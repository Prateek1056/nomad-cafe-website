// Signature element: a rooftop skyline strung with lights.
// Echoes the "rooftop escape at night" identity across sections
// without repeating a generic icon or stock-photo divider.
export default function SkylineDivider({ className = "", flip = false }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-[54px] sm:h-[70px]"
      >
        <path
          d="M0 90 L0 58 L60 58 L60 40 L110 40 L110 58 L180 58 L180 22 L200 22 L200 58 L260 58 L260 46 L330 46 L330 30 L360 30 L360 58 L430 58 L430 14 L470 14 L470 58 L540 58 L540 36 L600 36 L600 58 L670 58 L670 24 L700 24 L700 58 L780 58 L780 44 L840 44 L840 18 L880 18 L880 58 L950 58 L950 30 L1010 30 L1010 58 L1080 58 L1080 40 L1130 40 L1130 58 L1200 58 L1200 20 L1240 20 L1240 58 L1310 58 L1310 46 L1380 46 L1380 58 L1440 58 L1440 90 Z"
          fill="var(--color-ink)"
        />
        {[
          40, 130, 220, 310, 400, 490, 580, 670, 760, 850, 940, 1030, 1120,
          1210, 1300, 1390,
        ].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={i % 2 === 0 ? 10 : 16}
            r="2.4"
            fill="var(--color-gold-soft)"
            opacity="0.9"
          />
        ))}
      </svg>
    </div>
  );
}
