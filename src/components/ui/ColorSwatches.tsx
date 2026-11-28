import { Check } from "lucide-react";
import type { ColorOption } from "../../types";

interface ColorSwatchesProps {
  colors: ColorOption[];
  selectedColor: ColorOption;
  onSelect: (color: ColorOption) => void;
  showLabel?: boolean;
  size?: "sm" | "md";
}

const ColorSwatches = ({
  colors,
  selectedColor,
  onSelect,
  showLabel = true,
  size = "md",
}: ColorSwatchesProps) => {
  const dimension = size === "sm" ? "w-5 h-5" : "w-6 h-6";

  return (
    <div className="flex flex-col gap-2">
      {showLabel && (
        <span className="font-poppins text-xs tracking-wide text-dimWhite">
          Color: <span className="text-white font-medium">{selectedColor.name}</span>
        </span>
      )}
      <div
        role="radiogroup"
        aria-label="Select shirt color"
        className="flex items-center gap-3 flex-wrap"
      >
        {colors.map((color) => {
          const isSelected = selectedColor.id === color.id;
          const isLight = color.hex.toUpperCase() === "#D9D9D9";

          return (
            <button
              key={color.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={color.name}
              title={color.name}
              onClick={() => onSelect(color)}
              style={{ backgroundColor: color.hex }}
              className={`${dimension} rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer border ${
                isSelected
                  ? "ring-2 ring-secondary ring-offset-2 ring-offset-primary scale-110 border-white/80"
                  : "border-white/25 hover:scale-110"
              } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary`}
            >
              {isSelected && (
                <Check
                  className={`w-3.5 h-3.5 stroke-[3] ${isLight ? "text-primary" : "text-white"}`}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ColorSwatches;
