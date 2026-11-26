import { cn } from "@/lib/utils";

const LOGO_SRC = "/images/logo.jpg?v=2";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={LOGO_SRC}
      alt="Авто-Эмир"
      className={cn("size-11 rounded-full object-cover ring-2 ring-white/80 bg-white", className)}
      width={44}
      height={44}
    />
  );
}

export function BrandLockup({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5 text-fg", className)}>
      <img
        src={LOGO_SRC}
        alt="Авто-Эмир"
        className="size-11 shrink-0 rounded-full object-cover ring-2 ring-white/80 bg-white"
        width={44}
        height={44}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-medium tracking-tight">Авто-Эмир</span>
        <span className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-muted">
          автошкола
        </span>
      </span>
    </span>
  );
}
