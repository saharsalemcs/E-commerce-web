import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { logout } from "@/features/auth/authActions";
import { cn } from "@/lib/cn";

const LINKS = [
  { href: "/account", label: "Details" },
  { href: "/account/addresses", label: "Addresses" },
  { href: "/account/password", label: "Password" },
];

// Rendered by each page and not by a layout, for the reason given in AuthShell.
export function AccountShell({ title, current, children }) {
  return (
    <Container className="grid items-start gap-8 pt-10 lg:grid-cols-[14rem_1fr] lg:gap-14">
      <div className="bg-surface overflow-hidden rounded-3xl lg:sticky lg:top-32">
        <div aria-hidden="true" className="awning" />
        <nav
          aria-label="My account"
          className="flex flex-wrap items-center gap-1 p-3 lg:flex-col lg:items-stretch"
        >
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === current ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 font-semibold transition",
                href === current ? "bg-brand text-white" : "hover:bg-white",
              )}
            >
              {label}
            </Link>
          ))}
          <form action={logout} className="lg:mt-4">
            <Button type="submit" variant="outline" size="sm">
              Sign out
            </Button>
          </form>
        </nav>
      </div>
      <div className="min-w-0 space-y-6">
        <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        {children}
      </div>
    </Container>
  );
}
