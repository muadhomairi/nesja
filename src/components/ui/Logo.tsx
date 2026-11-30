import Link from "next/link";

/**
 * The NESJA symbol: the original interwoven mark from the NESJA brand guidelines, the same raster files NESJA.OS and
 * NESJA Engage use (public/brand/nesja-symbol-*.png). Never redraw or recolour it.
 */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/nesja-symbol-64.png" srcSet="/brand/nesja-symbol-64.png 1x, /brand/nesja-symbol-128.png 2x, /brand/nesja-symbol-256.png 4x"
      width={28} height={28} alt="" aria-hidden="true" draggable={false} className={`shrink-0 select-none object-contain ${className}`} />
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 rounded-lg ${className}`} aria-label="NESJA.OS home">
      <LogoMark />
      <span className="font-display text-[1.05rem] font-bold tracking-[-0.02em] text-cloud">
        NESJA<span className="font-medium text-teal">.OS</span>
      </span>
    </Link>
  );
}
