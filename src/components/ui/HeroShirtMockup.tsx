import { useEffect, useMemo, useRef, useState } from "react";
import { baju } from "../../assets";
import bajuSvgRaw from "../../assets/svg/baju.svg?raw";

interface HeroShirtMockupProps {
  colorHex: string;
  colorName: string;
  alt: string;
}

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
 * Renders the hero 3D t-shirt mockup on a canvas and dynamically recolors
 * the shirt fabric to match the selected swatch while preserving folds,
 * highlights, shadows, and the chest/back graphic artwork.
 */
const HeroShirtMockup = ({ colorHex, colorName, alt }: HeroShirtMockupProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceImageDataRef = useRef<ImageData | null>(null);
  const [isReady, setIsReady] = useState(false);

  const shirtDataUri = useMemo(() => {
    const match = bajuSvgRaw.match(IMAGE_DATA_URI_REGEX);
    return match ? match[1] : baju;
  }, []);

  // Load and cache the base 1080x1080 shirt raster once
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
      sourceImageDataRef.current = ctx.getImageData(0, 0, offscreen.width, offscreen.height);
      setIsReady(true);
    };
    img.src = shirtDataUri;

    return () => {
      cancelled = true;
    };
  }, [shirtDataUri]);

  // Recolor fabric pixels whenever colorHex changes (or once base image is ready)
  useEffect(() => {
    if (!isReady || !sourceImageDataRef.current || !canvasRef.current) return;

    const src = sourceImageDataRef.current;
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

    for (let i = 0; i < srcData.length; i += 4) {
      const a = srcData[i + 3];
      if (a === 0) {
        dstData[i + 3] = 0;
        continue;
      }

      const r = srcData[i];
      const g = srcData[i + 1];
      const b = srcData[i + 2];

      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
      const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
      const chroma = (maxC - minC) / 255;

      // Isolate dark neutral shirt fabric while keeping bright/colored print artwork intact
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

      // Map original fabric luminance into 3D fold shading + subtle cotton specular highlight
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
    }

    ctx.putImageData(out, 0, 0);
  }, [colorHex, isReady]);

  return (
    <div className="relative w-full max-w-[420px] sm:max-w-[520px] lg:max-w-[580px] z-[5] select-none flex items-center justify-center">
      {!isReady && (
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
          isReady ? "opacity-100" : "opacity-0 absolute inset-0 pointer-events-none"
        }`}
      />
    </div>
  );
};

export default HeroShirtMockup;
