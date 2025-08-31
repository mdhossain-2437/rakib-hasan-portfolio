import { useRef } from "react";
import { useMobileEngine } from "@/hooks/use-mobile-engine";
import { cn } from "@/lib/utils";

interface Mobile3DCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function Mobile3DCard({
  children,
  className,
  glowColor = "var(--primary)",
  ...props
}: Mobile3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isIntersecting, scrollProgress } = useMobileEngine(cardRef);

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative overflow-hidden rounded-xl",
        "transform-gpu transition-all duration-300 ease-out",
        "hover:shadow-xl dark:hover:shadow-2xl",
        "before:absolute before:inset-0 before:z-10",
        "before:bg-gradient-to-br before:from-transparent before:to-black/5",
        "dark:before:to-white/5",
        isIntersecting
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0",
        className
      )}
      style={{
        transform: `perspective(1000px) scale(${1 + scrollProgress * 0.05})`,
        boxShadow: `0 0 20px ${glowColor}`,
      }}
      {...props}
    >
      <div className="relative z-20">{children}</div>
    </div>
  );
}
