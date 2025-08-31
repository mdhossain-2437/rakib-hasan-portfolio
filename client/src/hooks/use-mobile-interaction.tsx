import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "./use-mobile";

interface MobileInteractionState {
  isInView: boolean;
  tiltX: number;
  tiltY: number;
  glowX: number;
  glowY: number;
}

export const useMobileInteraction = (
  elementRef: React.RefObject<HTMLElement>
) => {
  const isMobile = useIsMobile();
  const [state, setState] = useState<MobileInteractionState>({
    isInView: false,
    tiltX: 0,
    tiltY: 0,
    glowX: 50,
    glowY: 50,
  });

  const observerRef = useRef<IntersectionObserver | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!elementRef.current || !isMobile) return;

    // Intersection Observer for scroll animations
    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        setState((prev) => ({
          ...prev,
          isInView: entry.isIntersecting,
        }));
      },
      { threshold: 0.1 }
    );

    observerRef.current.observe(elementRef.current);

    // Touch event handlers
    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      const element = elementRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      touchStartRef.current = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const element = elementRef.current;
      if (!element || !touchStartRef.current) return;

      const rect = element.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      // Calculate tilt based on touch movement
      const tiltX = ((y / rect.height) * 2 - 1) * 10;
      const tiltY = ((x / rect.width) * 2 - 1) * 10;

      // Calculate glow position (0-100%)
      const glowX = (x / rect.width) * 100;
      const glowY = (y / rect.height) * 100;

      setState((prev) => ({
        ...prev,
        tiltX,
        tiltY,
        glowX,
        glowY,
      }));

      // Update CSS variables for glow effect
      element.style.setProperty("--x", `${glowX}%`);
      element.style.setProperty("--y", `${glowY}%`);
    };

    const handleTouchEnd = () => {
      if (!elementRef.current) return;

      // Reset tilt and touch state
      setState((prev) => ({
        ...prev,
        tiltX: 0,
        tiltY: 0,
      }));

      touchStartRef.current = null;
    };

    const element = elementRef.current;
    if (isMobile) {
      element.addEventListener("touchstart", handleTouchStart);
      element.addEventListener("touchmove", handleTouchMove);
      element.addEventListener("touchend", handleTouchEnd);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      if (isMobile && element) {
        element.removeEventListener("touchstart", handleTouchStart);
        element.removeEventListener("touchmove", handleTouchMove);
        element.removeEventListener("touchend", handleTouchEnd);
      }
    };
  }, [elementRef, isMobile]);

  return state;
};
