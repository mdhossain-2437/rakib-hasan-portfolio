import { useEffect } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const setupMobileEnhancements = () => {
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isMobile) return;

    // Add viewport meta tag with proper mobile settings
    let viewportMeta = document.querySelector('meta[name="viewport"]');
    if (!viewportMeta) {
      viewportMeta = document.createElement("meta");
      viewportMeta.name = "viewport";
      document.head.appendChild(viewportMeta);
    }
    viewportMeta.content =
      "width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no";

    // Add mobile-specific CSS class to body
    document.body.classList.add("mobile-enhanced");

    // Smooth scroll polyfill for iOS
    if (
      typeof CSS.supports === "function" &&
      !CSS.supports("overflow-y: overlay")
    ) {
      document.body.style.WebkitOverflowScrolling = "touch";
    }

    // Handle safe areas
    document.body.style.setProperty(
      "--safe-area-inset-top",
      "env(safe-area-inset-top)"
    );
    document.body.style.setProperty(
      "--safe-area-inset-bottom",
      "env(safe-area-inset-bottom)"
    );
    document.body.style.setProperty(
      "--safe-area-inset-left",
      "env(safe-area-inset-left)"
    );
    document.body.style.setProperty(
      "--safe-area-inset-right",
      "env(safe-area-inset-right)"
    );

    // Disable pull-to-refresh on mobile
    document.body.style.overscrollBehavior = "none";

    // Add touch-action manipulation for better touch response
    document.body.style.touchAction = "manipulation";

    return () => {
      document.body.classList.remove("mobile-enhanced");
      document.body.style.removeProperty("--safe-area-inset-top");
      document.body.style.removeProperty("--safe-area-inset-bottom");
      document.body.style.removeProperty("--safe-area-inset-left");
      document.body.style.removeProperty("--safe-area-inset-right");
      document.body.style.removeProperty("overscroll-behavior");
      document.body.style.removeProperty("touch-action");
    };
  }, [isMobile]);
};

export default setupMobileEnhancements;
