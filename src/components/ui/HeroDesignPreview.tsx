import { useMemo } from "react";
import angelSvgRaw from "../../assets/svg/angel.svg?raw";
import eufoSvgRaw from "../../assets/svg/eufo.svg?raw";
import hypoSvgRaw from "../../assets/svg/hypo.svg?raw";
import selenaSvgRaw from "../../assets/svg/selena.svg?raw";
import svSvgRaw from "../../assets/svg/sv.svg?raw";
import t1SvgRaw from "../../assets/svg/t1.svg?raw";
import throneSvgRaw from "../../assets/svg/throne.svg?raw";
import tvSvgRaw from "../../assets/svg/tv.svg?raw";
import type { ColorOption, Product } from "../../types";
import HeroShirtMockup from "./HeroShirtMockup";

interface HeroDesignPreviewProps {
  product: Product;
  color: ColorOption;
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

interface ExtractedPhoto {
  viewBox: string;
  rectX: number;
  rectY: number;
  rectW: number;
  rectH: number;
  matrix: string;
  imgW: number;
  imgH: number;
  dataUri: string;
}

function extractPhotoFromSvg(raw: string): ExtractedPhoto | null {
  const rectMatch = raw.match(/<rect([^>]*fill="url\(#pattern0\)"[^>]*)>/);
  const matrixMatch = raw.match(/transform="matrix\(([^)]+)\)"/);
  const imageMatch = raw.match(
    /<image[^>]*width="(\d+)"[^>]*height="(\d+)"[^>]*xlink:href="(data:image\/[^"]+)"/
  );

  if (!rectMatch || !matrixMatch || !imageMatch) return null;

  const rectAttrs = rectMatch[1];
  const getAttr = (name: string, fallback: number) => {
    const m = rectAttrs.match(new RegExp(`\\b${name}="([\\d.]+)"`));
    return m ? parseFloat(m[1]) : fallback;
  };

  const rectX = getAttr("x", 0);
  const rectY = getAttr("y", 0);
  const rectW = getAttr("width", 333);
  const rectH = getAttr("height", 417);

  // Trim bottom ~20px where the card's white price badge overlaps
  const croppedH = Math.max(100, rectH - 22);

  return {
    viewBox: `${rectX} ${rectY} ${rectW} ${croppedH}`,
    rectX,
    rectY,
    rectW,
    rectH,
    matrix: matrixMatch[1],
    imgW: parseInt(imageMatch[1], 10),
    imgH: parseInt(imageMatch[2], 10),
    dataUri: imageMatch[3],
  };
}

/**
 * Displays the active Hero t-shirt design:
 * - "dark-soul" renders the interactive 3D color-tinted canvas mockup
 * - Other catalog designs render their clean cropped studio photo
 */
const HeroDesignPreview = ({ product, color }: HeroDesignPreviewProps) => {
  const extracted = useMemo(() => {
    if (product.id === "dark-soul") return null;
    const raw = RAW_SVG_BY_ID[product.id];
    return raw ? extractPhotoFromSvg(raw) : null;
  }, [product.id]);

  if (product.id === "dark-soul" || !extracted) {
    return <HeroShirtMockup colorHex={color.hex} colorName={color.name} alt={product.alt} />;
  }

  const patternId = `hero-pattern-${product.id}`;
  const imageId = `hero-image-${product.id}`;

  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[420px] z-[5] select-none">
      <div
        className="relative rounded-3xl overflow-hidden border border-white/15 bg-black/40 shadow-[0_28px_50px_rgba(0,0,0,0.85)] transition-colors duration-500"
        style={{ boxShadow: `0 28px 55px rgba(0,0,0,0.85), 0 0 40px ${color.hex}25` }}
      >
        <svg
          viewBox={extracted.viewBox}
          className="w-full h-auto block"
          role="img"
          aria-label={product.alt}
        >
          <defs>
            <pattern id={patternId} patternContentUnits="objectBoundingBox" width="1" height="1">
              <use xlinkHref={`#${imageId}`} transform={`matrix(${extracted.matrix})`} />
            </pattern>
            <image
              id={imageId}
              width={extracted.imgW}
              height={extracted.imgH}
              xlinkHref={extracted.dataUri}
            />
          </defs>
          <rect
            x={extracted.rectX}
            y={extracted.rectY}
            width={extracted.rectW}
            height={extracted.rectH}
            fill={`url(#${patternId})`}
          />
        </svg>

        {product.badge && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-poppins font-medium uppercase tracking-wider bg-black/70 text-secondary border border-secondary/30 backdrop-blur-md">
            {product.badge}
          </span>
        )}
      </div>
    </div>
  );
};

export default HeroDesignPreview;
