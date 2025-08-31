import { useEffect, useState } from "react";
import { useIsMobile } from "./use-mobile";

interface MobileEngineState {
  isIntersecting: boolean;
  tiltX: number;
  tiltY: number;
  scrollProgress: number;
}

export function useMobileEngine(ref: React.RefObject<HTMLElement>) {
  const isMobile = useIsMobile();
  const [state, setState] = useState<MobileEngineState>({
    isIntersecting: false,
    tiltX: 0,
    tiltY: 0,
    scrollProgress: 0,
  });

  useEffect(() => {
    if (!ref.current || !isMobile) return;

    const element = ref.current;

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setState((prev) => ({
            ...prev,
            isIntersecting: entry.isIntersecting,
          }));

          if (entry.isIntersecting) {
            element.style.transform = "translateY(0)";
            element.style.opacity = "1";
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "50px",
      }
    );

    observer.observe(element);

    // Touch tilt effect
    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const rect = element.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const tiltX = ((y - centerY) / centerY) * 10;
      const tiltY = ((centerX - x) / centerX) * 10;

      setState((prev) => ({
        ...prev,
        tiltX,
        tiltY,
      }));

      element.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.05, 1.05, 1.05)`;
    };

    const handleTouchEnd = () => {
      element.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
      setState((prev) => ({
        ...prev,
        tiltX: 0,
        tiltY: 0,
      }));
    };

    // Scroll progress
    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const scrollProgress = Math.max(
        0,
        Math.min(
          1,
          1 -
            (rect.bottom - window.innerHeight) /
              (rect.height + window.innerHeight)
        )
      );

      setState((prev) => ({
        ...prev,
        scrollProgress,
      }));
    };

    if (isMobile) {
      element.addEventListener("touchmove", handleTouchMove);
      element.addEventListener("touchend", handleTouchEnd);
      window.addEventListener("scroll", handleScroll);
    }

    return () => {
      observer.disconnect();
      if (isMobile) {
        element.removeEventListener("touchmove", handleTouchMove);
        element.removeEventListener("touchend", handleTouchEnd);
        window.removeEventListener("scroll", handleScroll);
      }
    };
  }, [ref, isMobile]);

  return state;
}
