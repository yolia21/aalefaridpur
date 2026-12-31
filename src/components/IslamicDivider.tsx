import React from "react";

interface IslamicDividerProps {
  variant?: "light" | "dark";
  className?: string;
}

export const IslamicDivider: React.FC<IslamicDividerProps> = ({
  variant = "light",
  className = ""
}) => {
  const starFill = variant === "dark" ? "#14533C" : "#0F3D2E";
  const goldStroke = variant === "dark" ? "#E2C374" : "#C5A059";

  return (
    <div
      aria-hidden="true"
      className={`notranslate flex items-center justify-center w-full max-w-md mx-auto select-none ${className}`}
    >
      <svg
        viewBox="0 0 360 36"
        className="w-full h-8 sm:h-9 overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left tapering gold arabesque flourish */}
        <path
          d="M12 18 H138"
          stroke={goldStroke}
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <path
          d="M62 18 C82 10, 102 10, 122 18 C102 26, 82 26, 62 18 Z"
          stroke={goldStroke}
          strokeWidth="0.85"
          strokeOpacity="0.55"
        />
        <path
          d="M122 18 C132 13, 142 13, 152 18 C142 23, 132 23, 122 18 Z"
          fill={starFill}
          fillOpacity="0.85"
          stroke={goldStroke}
          strokeWidth="0.9"
        />
        <circle cx="44" cy="18" r="2" fill={goldStroke} fillOpacity="0.7" />
        <circle cx="15" cy="18" r="1.2" fill={goldStroke} fillOpacity="0.45" />

        {/* Centered 8-Pointed Star (Rub el Hizb) in Gold & Hashemite Emerald */}
        <g transform="translate(180, 18)">
          <rect
            x="-10"
            y="-10"
            width="20"
            height="20"
            fill={starFill}
            stroke={goldStroke}
            strokeWidth="1.25"
          />
          <rect
            x="-10"
            y="-10"
            width="20"
            height="20"
            transform="rotate(45)"
            fill={starFill}
            stroke={goldStroke}
            strokeWidth="1.25"
          />
          <circle
            cx="0"
            cy="0"
            r="4.2"
            fill={variant === "dark" ? "#071624" : "#FAF6EE"}
            stroke={goldStroke}
            strokeWidth="1"
          />
          <circle cx="0" cy="0" r="1.6" fill={goldStroke} />
        </g>

        {/* Right tapering gold arabesque flourish */}
        <path
          d="M222 18 H348"
          stroke={goldStroke}
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <path
          d="M298 18 C278 10, 258 10, 238 18 C258 26, 278 26, 298 18 Z"
          stroke={goldStroke}
          strokeWidth="0.85"
          strokeOpacity="0.55"
        />
        <path
          d="M238 18 C228 13, 218 13, 208 18 C218 23, 228 23, 238 18 Z"
          fill={starFill}
          fillOpacity="0.85"
          stroke={goldStroke}
          strokeWidth="0.9"
        />
        <circle cx="316" cy="18" r="2" fill={goldStroke} fillOpacity="0.7" />
        <circle cx="345" cy="18" r="1.2" fill={goldStroke} fillOpacity="0.45" />
      </svg>
    </div>
  );
};

export default IslamicDivider;
