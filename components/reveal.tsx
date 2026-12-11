import { cn } from "@/lib/utils";

/**
 * Entrance animation that is safe by default:
 * the element is revealed by a plain CSS animation, so the content is
 * visible even if JavaScript never runs (unlike an IntersectionObserver /
 * framer-motion fade that leaves `opacity: 0` in the server HTML).
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={cn("reveal", className)}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
