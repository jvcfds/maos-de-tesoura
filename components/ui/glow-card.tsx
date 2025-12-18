import { cn } from "@/lib/cn";

export function GlowCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`
        relative rounded-3xl
        border border-primary/20
        bg-black/40
        shadow-[0_0_80px_rgba(124,108,255,0.25)]
        backdrop-blur-xl
        ${className}
      `}
    >
      {children}
    </div>
  );
}