import { useState } from "react";
import { getCategoryIcon } from "./categoryIcons";
import { cn } from "@/utils/cn";

interface BlogCoverProps {
  src?: string;
  alt: string;
  category: string;
  className?: string;
  aspect?: "video" | "wide";
}

export function BlogCover({
  src,
  alt,
  category,
  className,
  aspect = "video",
}: BlogCoverProps) {
  const [failed, setFailed] = useState(false);
  const Icon = getCategoryIcon(category);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-navy to-brand/40",
          aspect === "video" ? "aspect-video" : "aspect-[21/9]",
          className
        )}
      >
        <div aria-hidden className="absolute inset-0 bg-grid opacity-25" />
        <div className="relative flex flex-col items-center gap-2 p-6 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/20 bg-white/10 text-cyan-300 backdrop-blur">
            <Icon className="h-6 w-6" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/75">
            {category}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        aspect === "video" ? "aspect-video" : "aspect-[21/9]",
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
    </div>
  );
}