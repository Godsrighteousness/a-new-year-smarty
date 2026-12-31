interface SunflowerGlyphProps {
  size?: number;
  className?: string;
}

const PETAL_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330] as const;

/**
 * Small, restrained sunflower emblem reserved for occasional quiet surprises.
 */
export function SunflowerGlyph({ size = 22, className }: SunflowerGlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(24 24)">
        {PETAL_ANGLES.map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-13"
            rx="3.4"
            ry="7.5"
            fill={angle % 60 === 0 ? '#EBBF45' : '#DFB23E'}
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="7.5" fill="#5D3D1C" />
        <circle r="5" fill="#744D23" />
        <circle cx="-1.6" cy="-1.4" r="0.85" fill="#EBD29B" fillOpacity="0.65" />
        <circle cx="1.8" cy="-0.8" r="0.7" fill="#EBD29B" fillOpacity="0.5" />
        <circle cx="0" cy="1.8" r="0.75" fill="#EBD29B" fillOpacity="0.55" />
      </g>
    </svg>
  );
}
