import { useEffect, useState } from "react";

/**
 * Custom hook for parallax scrolling effect
 * Returns a transform value based on scroll position
 * @param speed - The speed of the parallax effect (0.1 - 1.0, lower is slower)
 */
export function useParallax(speed: number = 0.5) {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * speed);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [speed]);

  return offsetY;
}
