import { useEffect, useMemo, useRef, useState } from "react";
import { baju } from "../../assets";
import angelSvgRaw from "../../assets/svg/angel.svg?raw";
import bajuSvgRaw from "../../assets/svg/baju.svg?raw";
import eufoSvgRaw from "../../assets/svg/eufo.svg?raw";
import hypoSvgRaw from "../../assets/svg/hypo.svg?raw";
import selenaSvgRaw from "../../assets/svg/selena.svg?raw";
import svSvgRaw from "../../assets/svg/sv.svg?raw";
import t1SvgRaw from "../../assets/svg/t1.svg?raw";
import throneSvgRaw from "../../assets/svg/throne.svg?raw";
import tvSvgRaw from "../../assets/svg/tv.svg?raw";

interface HeroShirtMockupProps {
  productId: string;
  colorHex: string;
  colorName: string;
  alt: string;
}

const RAW_SVG_BY_ID: Record<string, string> = {
  throne: throneSvgRaw,
  selena: selenaSvgRaw,
  "tv-static": tvSvgRaw,
  "sv-poetic": svSvgRaw,
  hypo: hypoSvgRaw,
  angel: angelSvgRaw,
  "t1-minimal": t1SvgRaw,
  eufo: eufoSvgRaw,
};

const IMAGE_DATA_URI_REGEX = /xlink:href="(data:image\/[^"]+)"/;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Computes a clean fabric-only luminance map for the 1080x1080 3D shirt
 * by inpaining over the original Dark Soul print area using surrounding fold shading.
 */
function buildBlankFabricLumMap(src: ImageData): Float32Array {
  const { width, height, data } = src;
  const lumMap = new Float32Array(width * height);
  const isFabric = new Uint8Array(width * height);

  const printMinX = Math.floor(width * 0.24);
  const printMaxX = Math.ceil(width * 0.76);
  const printMinY = Math.floor(height * 0.17);
  const printMaxY = Math.ceil(height * 0.78);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const p = idx * 4;
      const a = data[p + 3];
      if (a === 0) {
        lumMap[idx] = -1;
        continue;
      }

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
      const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
      const chroma = (maxC - minC) / 255;

      const inPrintBox = x >= printMinX && x <= printMaxX && y >= printMinY && y <= printMaxY;
      const fabricLike = lum <= 0.22 && chroma <= 0.06;

      if (!inPrintBox || fabricLike) {
        lumMap[idx] = Math.min(0.23, lum);
        isFabric[idx] = 1;
      } else {
        lumMap[idx] = -1;
      }
    }
  }

  // Horizontal interpolation across print pixels to preserve vertical fold shading
  for (let y = printMinY; y <= printMaxY; y++) {
    const rowOffset = y * width;
    let lastValidX = -1;

    for (let x = printMinX; x <= printMaxX; x++) {
      const idx = rowOffset + x;
      if (data[idx * 4 + 3] === 0) continue;

      if (isFabric[idx]) {
        if (lastValidX !== -1 && x - lastValidX > 1) {
          const leftLum = lumMap[rowOffset + lastValidX];
          const rightLum = lumMap[idx];
          const span = x - lastValidX;
          for (let k = lastValidX + 1; k < x; k++) {
            const kIdx = rowOffset + k;
            if (data[kIdx * 4 + 3] > 0 && !isFabric[kIdx]) {
              const t = (k - lastValidX) / span;
              lumMap[kIdx] = leftLum * (1 - t) + rightLum * t;
            }
          }
        }
        lastValidX = x;
      }
    }

    // Fallback for any remaining un-interpolated pixels in the row
    for (let x = printMinX; x <= printMaxX; x++) {
      const idx = rowOffset + x;
      if (data[idx * 4 + 3] > 0 && lumMap[idx] < 0) {
        lumMap[idx] = 0.095;
      }
    }
  }

  return lumMap;
}

/**
 * Extracts the back-print graphic from a catalog product SVG (e.g. Throne, Selena)
 * by rendering its embedded raster with its crop matrix and isolating the print
 * artwork from the shirt background.
 */
async function extractBackGraphicOverlay(
  rawSvg: string,
  targetW: number,
  targetH: number
): Promise<Uint8ClampedArray | null> {
  const rectMatch = rawSvg.match(/<rect([^>]*fill="url\(#pattern0\)"[^>]*)>/);
  const matrixMatch = rawSvg.match(/transform="matrix\(([^)]+)\)"/);
  const imageMatch = rawSvg.match(
    /<image[^>]*width="(\d+)"[^>]*height="(\d+)"[^>]*xlink:href="(data:image\/[^"]+)"/
  );

  if (!rectMatch || !matrixMatch || !imageMatch) return null;

  const rectAttrs = rectMatch[1];
  const getAttr = (name: string, fallback: number) => {
    const m = rectAttrs.match(new RegExp(`\\b${name}="([\\d.]+)"`));
    return m ? parseFloat(m[1]) : fallback;
  };

  const rectW = Math.round(getAttr("width", 333));
  const rectH = Math.round(getAttr("height", 417));
  const [a, , , d, tx, ty] = matrixMatch[1].split(/\s+/).map(Number);
  const imgW = parseInt(imageMatch[1], 10);
  const imgH = parseInt(imageMatch[2], 10);

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = reject;
    el.src = imageMatch[3];
  });

  // Render the exact pattern0 crop onto a small canvas
  const cropCanvas = document.createElement("canvas");
  cropCanvas.width = rectW;
  cropCanvas.height = rectH;
  const cropCtx = cropCanvas.getContext("2d", { willReadFrequently: true });
  if (!cropCtx) return null;

  const drawX = tx * rectW;
  const drawY = ty * rectH;
  const drawW = a * imgW * rectW;
  const drawH = d * imgH * rectH;
  cropCtx.drawImage(img, drawX, drawY, drawW, drawH);

  const cropData = cropCtx.getImageData(0, 0, rectW, rectH);
  const cd = cropData.data;

  // Flood-fill from outer borders to mark all connected white/light studio background
  const totalPx = rectW * rectH;
  const isStudioBg = new Uint8Array(totalPx);
  const queue = new Int32Array(totalPx);
  let head = 0;
  let tail = 0;

  const isBgPixel = (idx: number) => {
    const p = idx * 4;
    const r = cd[p];
    const g = cd[p + 1];
    const b = cd[p + 2];
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
    const chroma = (maxC - minC) / 255;
    return lum > 0.78 && chroma < 0.12;
  };

  for (let x = 0; x < rectW; x++) {
    const topIdx = x;
    const botIdx = (rectH - 1) * rectW + x;
    if (!isStudioBg[topIdx] && isBgPixel(topIdx)) {
      isStudioBg[topIdx] = 1;
      queue[tail++] = topIdx;
    }
    if (!isStudioBg[botIdx] && isBgPixel(botIdx)) {
      isStudioBg[botIdx] = 1;
      queue[tail++] = botIdx;
    }
  }
  for (let y = 1; y < rectH - 1; y++) {
    const leftIdx = y * rectW;
    const rightIdx = y * rectW + (rectW - 1);
    if (!isStudioBg[leftIdx] && isBgPixel(leftIdx)) {
      isStudioBg[leftIdx] = 1;
      queue[tail++] = leftIdx;
    }
    if (!isStudioBg[rightIdx] && isBgPixel(rightIdx)) {
      isStudioBg[rightIdx] = 1;
      queue[tail++] = rightIdx;
    }
  }

  while (head < tail) {
    const curr = queue[head++];
    const cx = curr % rectW;
    const cy = (curr - cx) / rectW;

    if (cx > 0) {
      const n = curr - 1;
      if (!isStudioBg[n] && isBgPixel(n)) {
        isStudioBg[n] = 1;
        queue[tail++] = n;
      }
    }
    if (cx < rectW - 1) {
      const n = curr + 1;
      if (!isStudioBg[n] && isBgPixel(n)) {
        isStudioBg[n] = 1;
        queue[tail++] = n;
      }
    }
    if (cy > 0) {
      const n = curr - rectW;
      if (!isStudioBg[n] && isBgPixel(n)) {
        isStudioBg[n] = 1;
        queue[tail++] = n;
      }
    }
    if (cy < rectH - 1) {
      const n = curr + rectW;
      if (!isStudioBg[n] && isBgPixel(n)) {
        isStudioBg[n] = 1;
        queue[tail++] = n;
      }
    }
  }

  // Dilate studio background mask by 3px to eliminate edge fringes near collar/shoulders
  const dilatedBg = new Uint8Array(isStudioBg);
  for (let pass = 0; pass < 3; pass++) {
    const prev = pass === 0 ? isStudioBg : new Uint8Array(dilatedBg);
    for (let y = 1; y < rectH - 1; y++) {
      for (let x = 1; x < rectW - 1; x++) {
        const idx = y * rectW + x;
        if (prev[idx]) continue;
        if (prev[idx - 1] || prev[idx + 1] || prev[idx - rectW] || prev[idx + rectW]) {
          dilatedBg[idx] = 1;
        }
      }
    }
  }

  // Detect whether the source shirt torso is dark or light
  let lumSum = 0;
  let lumCount = 0;
  for (let sy = Math.floor(rectH * 0.22); sy < Math.floor(rectH * 0.3); sy += 2) {
    for (let sx = Math.floor(rectW * 0.42); sx < Math.floor(rectW * 0.58); sx += 2) {
      const idx = sy * rectW + sx;
      if (dilatedBg[idx]) continue;
      const p = idx * 4;
      lumSum += (0.299 * cd[p] + 0.587 * cd[p + 1] + 0.114 * cd[p + 2]) / 255;
      lumCount++;
    }
  }
  const isLightShirt = lumCount > 0 && lumSum / lumCount > 0.55;

  // Isolate graphic print inside the torso region (excluding studio background)
  const torsoMinX = Math.floor(rectW * 0.25);
  const torsoMaxX = Math.ceil(rectW * 0.75);
  const torsoMinY = Math.floor(rectH * 0.2);
  const torsoMaxY = Math.ceil(rectH * 0.85);

  const graphicCanvas = document.createElement("canvas");
  graphicCanvas.width = rectW;
  graphicCanvas.height = rectH;
  const gCtx = graphicCanvas.getContext("2d", { willReadFrequently: true });
  if (!gCtx) return null;

  const gOut = gCtx.createImageData(rectW, rectH);
  const gd = gOut.data;

  for (let y = torsoMinY; y <= torsoMaxY; y++) {
    for (let x = torsoMinX; x <= torsoMaxX; x++) {
      const idx = y * rectW + x;
      if (dilatedBg[idx]) continue;

      const p = idx * 4;
      const r = cd[p];
      const g = cd[p + 1];
      const b = cd[p + 2];

      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
      const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
      const chroma = (maxC - minC) / 255;

      const lumMask = isLightShirt ? 1 - smoothstep(0.62, 0.78, lum) : smoothstep(0.2, 0.34, lum);
      const chromaMask = smoothstep(0.08, 0.18, chroma);
      const printAlpha = Math.max(lumMask, chromaMask);

      if (printAlpha > 0.02) {
        gd[p] = r;
        gd[p + 1] = g;
        gd[p + 2] = b;
        gd[p + 3] = Math.round(printAlpha * 255);
      }
    }
  }
  gCtx.putImageData(gOut, 0, 0);

  // Project the extracted graphic onto the 1080x1080 3D t-shirt's back-print area
  const overlayCanvas = document.createElement("canvas");
  overlayCanvas.width = targetW;
  overlayCanvas.height = targetH;
  const oCtx = overlayCanvas.getContext("2d", { willReadFrequently: true });
  if (!oCtx) return null;

  const srcBoxX = rectW * 0.25;
  const srcBoxY = rectH * 0.2;
  const srcBoxW = rectW * 0.5;
  const srcBoxH = rectH * 0.65;

  const dstW = targetW * 0.42;
  const dstH = targetH * 0.52;
  const dstX = targetW * 0.29;
  const dstY = targetH * 0.22;

  oCtx.save();
  // Slight perspective alignment with the 3D shirt torso
  oCtx.translate(dstX + dstW / 2, dstY + dstH / 2);
  oCtx.rotate(0.03);
  oCtx.drawImage(
    graphicCanvas,
    srcBoxX,
    srcBoxY,
    srcBoxW,
    srcBoxH,
    -dstW / 2,
    -dstH / 2,
    dstW,
    dstH
  );
  oCtx.restore();

  return oCtx.getImageData(0, 0, targetW, targetH).data;
}

/**
 * Renders the hero 3D t-shirt mockup on a canvas:
 * - Dynamically recolors the shirt fabric to match the selected swatch
 * - Preserves 3D folds, shadows, and highlights
 * - Composites the active product's back graphic onto the same 3D t-shirt model
 */
const HeroShirtMockup = ({ productId, colorHex, colorName, alt }: HeroShirtMockupProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceImageDataRef = useRef<ImageData | null>(null);
  const blankLumMapRef = useRef<Float32Array | null>(null);
  const graphicCacheRef = useRef<Record<string, Uint8ClampedArray | null>>({});

  const [isBaseReady, setIsBaseReady] = useState(false);
  const [loadedOverlayId, setLoadedOverlayId] = useState<string | null>(null);

  const shirtDataUri = useMemo(() => {
    const match = bajuSvgRaw.match(IMAGE_DATA_URI_REGEX);
    return match ? match[1] : baju;
  }, []);

  // Load and cache the base 1080x1080 3D shirt raster + blank fabric luminance map once
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      const offscreen = document.createElement("canvas");
      offscreen.width = img.naturalWidth || 1080;
      offscreen.height = img.naturalHeight || 1080;
      const ctx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, offscreen.width, offscreen.height);
      sourceImageDataRef.current = imageData;
      blankLumMapRef.current = buildBlankFabricLumMap(imageData);
      setIsBaseReady(true);
    };
    img.src = shirtDataUri;

    return () => {
      cancelled = true;
    };
  }, [shirtDataUri]);

  // Extract and cache the back-print graphic for non-Dark-Soul designs
  useEffect(() => {
    if (!isBaseReady || !sourceImageDataRef.current) return;
    if (productId === "dark-soul" || productId in graphicCacheRef.current) return;

    const rawSvg = RAW_SVG_BY_ID[productId];
    if (!rawSvg) return;

    let cancelled = false;
    const { width, height } = sourceImageDataRef.current;

    extractBackGraphicOverlay(rawSvg, width, height)
      .then((overlay) => {
        if (cancelled) return;
        graphicCacheRef.current[productId] = overlay;
        setLoadedOverlayId(productId);
      })
      .catch(() => {
        if (!cancelled) {
          graphicCacheRef.current[productId] = null;
          setLoadedOverlayId(productId);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [productId, isBaseReady]);

  // Composite final colored 3D t-shirt + back graphic onto the visible canvas
  useEffect(() => {
    if (!isBaseReady || !sourceImageDataRef.current || !canvasRef.current) return;

    const graphicOverlay =
      productId === "dark-soul" ? null : (graphicCacheRef.current[productId] ?? null);

    const src = sourceImageDataRef.current;
    const blankLum = blankLumMapRef.current;
    const canvas = canvasRef.current;
    if (canvas.width !== src.width || canvas.height !== src.height) {
      canvas.width = src.width;
      canvas.height = src.height;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const [targetR, targetG, targetB] = hexToRgb(colorHex);
    const out = ctx.createImageData(src.width, src.height);
    const srcData = src.data;
    const dstData = out.data;
    const isOriginalDarkSoul = productId === "dark-soul" || !blankLum;

    for (let i = 0; i < srcData.length; i += 4) {
      const a = srcData[i + 3];
      if (a === 0) {
        dstData[i + 3] = 0;
        continue;
      }

      const r = srcData[i];
      const g = srcData[i + 1];
      const b = srcData[i + 2];

      if (isOriginalDarkSoul) {
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
        const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
        const chroma = (maxC - minC) / 255;

        const lumWeight = 1 - smoothstep(0.28, 0.48, lum);
        const chromaWeight = 1 - smoothstep(0.06, 0.16, chroma);
        const fabricWeight = lumWeight * chromaWeight;

        if (fabricWeight <= 0.001) {
          dstData[i] = r;
          dstData[i + 1] = g;
          dstData[i + 2] = b;
          dstData[i + 3] = a;
          continue;
        }

        const t = Math.max(0, Math.min(1, (lum - 0.025) / 0.175));
        const shade = 0.36 + t * 0.84;
        const specular = t > 0.7 ? (t - 0.7) * 35 : 0;

        const tintedR = Math.min(255, targetR * shade + specular);
        const tintedG = Math.min(255, targetG * shade + specular);
        const tintedB = Math.min(255, targetB * shade + specular);

        dstData[i] = Math.round(r * (1 - fabricWeight) + tintedR * fabricWeight);
        dstData[i + 1] = Math.round(g * (1 - fabricWeight) + tintedG * fabricWeight);
        dstData[i + 2] = Math.round(b * (1 - fabricWeight) + tintedB * fabricWeight);
        dstData[i + 3] = a;
      } else {
        // Recolor blank 3D shirt fabric using the inpainted fold luminance map
        const pxIdx = i >> 2;
        const lum = blankLum[pxIdx] >= 0 ? blankLum[pxIdx] : 0.095;
        const t = Math.max(0, Math.min(1, (lum - 0.025) / 0.175));
        const shade = 0.36 + t * 0.84;
        const specular = t > 0.7 ? (t - 0.7) * 35 : 0;

        let outR = Math.min(255, targetR * shade + specular);
        let outG = Math.min(255, targetG * shade + specular);
        let outB = Math.min(255, targetB * shade + specular);

        // Composite extracted back graphic modulated by the 3D fold shading
        if (graphicOverlay) {
          const ga = graphicOverlay[i + 3] / 255;
          if (ga > 0.01) {
            const foldMod = 0.78 + 0.25 * Math.min(1.1, shade);
            const gr = Math.min(255, graphicOverlay[i] * foldMod);
            const gg = Math.min(255, graphicOverlay[i + 1] * foldMod);
            const gb = Math.min(255, graphicOverlay[i + 2] * foldMod);

            outR = outR * (1 - ga) + gr * ga;
            outG = outG * (1 - ga) + gg * ga;
            outB = outB * (1 - ga) + gb * ga;
          }
        }

        dstData[i] = Math.round(outR);
        dstData[i + 1] = Math.round(outG);
        dstData[i + 2] = Math.round(outB);
        dstData[i + 3] = a;
      }
    }

    ctx.putImageData(out, 0, 0);
  }, [productId, colorHex, isBaseReady, loadedOverlayId]);

  return (
    <div className="relative w-full max-w-[420px] sm:max-w-[520px] lg:max-w-[580px] z-[5] select-none flex items-center justify-center">
      {!isBaseReady && (
        <img
          src={baju}
          alt={alt}
          fetchPriority="high"
          className="w-full h-auto object-contain drop-shadow-[0_28px_40px_rgba(0,0,0,0.8)]"
        />
      )}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`${alt} in ${colorName}`}
        className={`w-full h-auto object-contain -rotate-[5.43deg] drop-shadow-[0_28px_40px_rgba(0,0,0,0.8)] transition-opacity duration-300 ${
          isBaseReady ? "opacity-100" : "opacity-0 absolute inset-0 pointer-events-none"
        }`}
      />
    </div>
  );
};

export default HeroShirtMockup;
