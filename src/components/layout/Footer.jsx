import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-brand-dark mt-20 text-white">
      <Container className="flex flex-col justify-between gap-8 py-12 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-white/75">
            Pay in cash when your order arrives. All prices are in Egyptian
            pounds.
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-6 font-medium">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/products" className="hover:underline">
            All products
          </Link>
        </nav>
      </Container>
    </footer>
  );
}
