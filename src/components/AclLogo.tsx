import Link from "next/link";

interface AclLogoProps {
  variant?: "light" | "dark";
  showFullName?: boolean;
}

/**
 * Simple geometric ACL wordmark.
 * Replace the <svg> mark below with an <Image> when an official logo file is supplied.
 */
export function AclLogo({
  variant = "dark",
  showFullName = true,
}: AclLogoProps) {
  const isLightText = variant === "light";

  return (
    <Link
      href="/#home"
      className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 rounded-md"
      aria-label="Apurva Computers & Laptops (ACL) Home"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1324] border border-sky-400/25 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 18L9.2 6H12.2L16.9 18H14.1L13 15H8.4L7.3 18H4.5ZM9.1 12.8H12.3L10.7 8.4L9.1 12.8Z"
            fill="#FFFFFF"
          />
          <path
            d="M18.2 8.5V15.5C18.2 16.6 19.1 17.5 20.2 17.5H21.2"
            stroke="#0EA5E9"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="20.6" cy="6.4" r="1.4" fill="#38BDF8" />
        </svg>
      </span>

      <span className="flex flex-col leading-tight">
        <span
          className={`font-[family-name:var(--font-jakarta)] text-base font-bold tracking-tight ${
            isLightText ? "text-white" : "text-[#0B1324]"
          }`}
        >
          ACL
        </span>
        {showFullName && (
          <span
            className={`text-[11px] font-medium tracking-wide ${
              isLightText ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Apurva Computers &amp; Laptops
          </span>
        )}
      </span>
    </Link>
  );
}
