import { cn } from "@/lib/cn";

export function Button({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        `
        rounded-full
        bg-primary
        px-6 py-3
        text-sm font-semibold text-black
        shadow-glow
        transition
        hover:scale-[1.03]
        hover:shadow-[0_0_80px_rgba(124,108,255,0.6)]
        active:scale-100
        `,
        className
      )}
      {...props}
    />
  );
}