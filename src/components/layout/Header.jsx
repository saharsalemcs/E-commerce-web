import Link from "next/link";
import { Suspense } from "react";
import { AccountLink } from "./AccountLink";
import { CartLink } from "./CartLink";
import { CategoryMenu } from "./CategoryMenu";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";

export function Header() {
  return (
    <header className="sticky top-0 z-20 bg-white">
      <Container className="flex items-center gap-2 pt-3 pb-2 sm:gap-8">
        <Link href="/" className="text-brand shrink-0 rounded">
          <Logo compact />
        </Link>
        <div className="min-h-12 min-w-0 flex-1">
          <Suspense>
            <SearchBar />
          </Suspense>
        </div>
        {/* The fixed width keeps the search bar still while these load. */}
        <div className="flex min-w-24 items-center justify-end sm:min-w-40">
          <Suspense>
            <AccountLink />
          </Suspense>
          <Suspense>
            <CartLink />
          </Suspense>
        </div>
      </Container>
      <nav aria-label="Categories">
        <Container>
          <ul className="-mx-4 flex min-h-11 [scrollbar-width:none] gap-1 overflow-x-auto px-4 pt-1 pb-2">
            <Suspense>
              <CategoryMenu />
            </Suspense>
          </ul>
        </Container>
      </nav>
    </header>
  );
}
