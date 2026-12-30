import { Container } from "@/components/layout/Container";
import { toneAt } from "@/features/catalog/tones";

// Each page renders this itself instead of sharing a layout: Next.js scrolls to
// where the page starts, and inside a layout that is the form, not the top.
export function AuthShell({ children }) {
  return (
    <Container className="grid gap-10 pt-8 lg:grid-cols-2 lg:gap-16">
      <div
        style={{ backgroundColor: toneAt(0) }}
        className="hidden min-h-140 flex-col justify-between overflow-hidden rounded-3xl lg:flex"
      >
        <div aria-hidden="true" className="awning" />
        <p className="font-display p-10 text-6xl leading-none font-extrabold tracking-tight text-balance">
          Every stall in one market.
        </p>
      </div>
      <div className="mx-auto w-full max-w-md space-y-6 self-center py-4 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4">
        {children}
      </div>
    </Container>
  );
}
