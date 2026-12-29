import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function HomeSection({ id, title, href, linkText, children }) {
  return (
    <section aria-labelledby={id} className="pt-16">
      <Container className="space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id={id} className="text-3xl font-bold sm:text-4xl">
            {title}
          </h2>
          {href && (
            <Link
              href={href}
              className="shrink-0 font-semibold underline underline-offset-4 hover:no-underline"
            >
              {linkText}
            </Link>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}
