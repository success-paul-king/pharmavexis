
import { Link } from "react-router-dom";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export default function Logo({
  variant = "light",
  className = "",
}: LogoProps) {
  const isLight = variant === "light";
  const primary = isLight ? "#A3F7BF" : "#0D9488";
  const background = isLight ? "#061311" : "#F4F8F6";

  return (
    <Link
      to="/"
      aria-label="Pharmavexis homepage"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <svg
        width="42"
        height="42"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M32 3 L57 17 V47 L32 61 L7 47 V17 Z"
          stroke={primary}
          strokeWidth="2.5"
        />

        <path
          d="M18 18 L46 46 M46 18 L18 46"
          stroke={primary}
          strokeWidth="7"
          strokeLinecap="round"
        />

        <circle
          cx="32"
          cy="32"
          r="5"
          fill={background}
          stroke="#14B8A6"
          strokeWidth="2"
        />

        {[
          [18, 18],
          [46, 18],
          [18, 46],
          [46, 46],
        ].map(([x, y]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="3"
            fill="#14B8A6"
          />
        ))}
      </svg>

      <span
        className={`font-heading text-[27px] font-bold tracking-[-0.06em] ${
          isLight ? "text-white" : "text-midnight"
        }`}
      >
        pharma
        <span style={{ color: primary }}>vexis</span>
      </span>
    </Link>
  );
}
