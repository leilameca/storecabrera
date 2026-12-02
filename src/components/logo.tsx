import Link from "next/link";
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${compact ? "brand-compact" : ""}`}
      aria-label="Store Cabrera, inicio"
    >
      <span>
        <img
          src={`/assets/logos/${compact ? "mark" : "primary"}-source.png`}
          alt=""
          width="1448"
          height="1086"
        />
      </span>
    </Link>
  );
}
