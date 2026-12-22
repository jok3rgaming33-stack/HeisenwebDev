export function PeriodicH({
  size = "md",
}: {
  size?: "sm" | "md" | "lg"
}) {
  const box =
    size === "lg"
      ? "h-16 w-16 text-[2.35rem] sm:h-[4.5rem] sm:w-[4.5rem] sm:text-[2.85rem]"
      : size === "sm"
        ? "h-8 w-8 text-[1.15rem]"
        : "h-9 w-9 text-[1.35rem]"
  const n =
    size === "lg" ? "text-[9px] sm:text-[10px]" : size === "sm" ? "text-[7px]" : "text-[8px]"

  return (
    <span
      className={`relative inline-flex items-center justify-center border-[1.5px] border-[#e4d7b0] font-serif font-bold leading-none text-[#e4d7b0] ${box}`}
      aria-hidden="true"
    >
      <span className={`absolute left-1 top-0.5 font-sans font-semibold ${n}`}>1</span>
      H
    </span>
  )
}

export function BrandWordmark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const word =
    size === "lg"
      ? "text-4xl tracking-[0.04em] sm:text-6xl md:text-7xl"
      : size === "sm"
        ? "text-lg tracking-[0.06em]"
        : "text-[15px] tracking-[0.08em] sm:text-base"

  return (
    <span className="flex items-center gap-1.5 sm:gap-2">
      <PeriodicH size={size === "lg" ? "lg" : size === "sm" ? "sm" : "md"} />
      <span className="sr-only">HeisenWeb</span>
      <span aria-hidden="true" className={`font-display font-semibold uppercase text-[#e4d7b0] ${word}`}>
        eisenweb
      </span>
    </span>
  )
}
