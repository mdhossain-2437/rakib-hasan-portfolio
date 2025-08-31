import { useRef } from "react";
import { useMobileInteraction } from "@/hooks/use-mobile-interaction";
import { cn } from "@/lib/utils";

interface MobileCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function MobileCard({
  children,
  className,
  glowColor = "var(--primary)",
  ...props
}: MobileCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isInView, tiltX, tiltY, glowX, glowY } =
    useMobileInteraction(cardRef);

  return (
    <div
      ref={cardRef}
      className={cn(
        "card-mobile mobile-3d-card mobile-gesture-feedback",
        "transform-gpu transition-all duration-300 ease-out",
        "relative overflow-hidden rounded-xl",
        isInView ? "mobile-scroll-reveal visible" : "mobile-scroll-reveal",
        className
      )}
      style={
        {
          transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1, 1, 1)`,
          "--primary-rgb":
            glowColor.match(/\d+/g)?.join(", ") || "139, 92, 246",
        } as React.CSSProperties
      }
      {...props}
    >
      <div className="card-mobile-content relative z-10">{children}</div>
      <div
        className="card-mobile-glow"
        style={
          {
            "--x": `${glowX}%`,
            "--y": `${glowY}%`,
          } as React.CSSProperties
        }
      />
    </div>
  );
}
