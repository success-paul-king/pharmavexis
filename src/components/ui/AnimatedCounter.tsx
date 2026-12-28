
import { useEffect, useState } from "react";
import {
  animate,
  useReducedMotion,
} from "motion/react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
}

export default function AnimatedCounter({
  value,
  suffix = "",
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const controls = animate(0, value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (latest) => setCount(latest),
    });

    return () => controls.stop();
  }, [value, reduceMotion]);

  const decimals = Number.isInteger(value) ? 0 : 1;

  const formatted = (reduceMotion ? value : count).toLocaleString(
    "en-US",
    {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }
  );

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}
