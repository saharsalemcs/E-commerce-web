"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/cn";

export function CategoryLinks({ links }) {
  const pathname = usePathname();
  const selected = useSearchParams().get("category");

  return links.map(({ href, slug, name, tone }) => {
    const active = pathname === "/products" && selected === slug;
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          style={{ "--tone": tone }}
          className={cn(
            "block rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition hover:bg-(--tone)",
            active && "bg-(--tone)",
          )}
        >
          {name}
        </Link>
      </li>
    );
  });
}
