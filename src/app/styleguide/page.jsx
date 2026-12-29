import { Container } from "@/components/layout/Container";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input, Select } from "@/components/ui/Field";
import { Price } from "@/components/ui/Price";
import { Skeleton } from "@/components/ui/Skeleton";
import { toneAt } from "@/features/catalog/tones";

export const metadata = { title: "Styleguide", robots: { index: false } };

function Section({ title, children }) {
  return (
    <section className="border-line space-y-4 border-t pt-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <Container className="max-w-4xl space-y-8 py-10">
      <h1 className="text-5xl font-extrabold">Styleguide</h1>

      <Section title="Colours">
        <div className="flex flex-wrap gap-2">
          {["bg-ink", "bg-brand", "bg-accent", "bg-surface"].map((name) => (
            <div key={name} className={`size-14 rounded-2xl ${name}`} />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              style={{ backgroundColor: toneAt(i) }}
              className="size-14 rounded-2xl"
            />
          ))}
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Shop now</Button>
          <Button variant="accent">Add to cart</Button>
          <Button variant="outline">Cancel</Button>
          <Button variant="danger" size="sm">
            Remove
          </Button>
          <Button loading>Saving</Button>
          <Button size="lg" disabled>
            Sold out
          </Button>
        </div>
      </Section>

      <Section title="Form fields">
        <Input label="Email" type="email" placeholder="you@example.com" />
        <Input label="Phone" error="Enter a valid phone number." />
        <Select label="Sort by" defaultValue="newest">
          <option value="newest">Newest</option>
          <option value="price_asc">Price, low to high</option>
        </Select>
      </Section>

      <Section title="Badges and price">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>New</Badge>
          <Badge tone="success">In stock</Badge>
          <Badge tone="danger">Sold out</Badge>
          <Badge tone="accent">Sale</Badge>
          <Price piasters={129950} className="text-2xl" />
        </div>
      </Section>

      <Section title="Feedback">
        <Alert>Something went wrong.</Alert>
        <Alert tone="success">Saved.</Alert>
        <Skeleton className="h-24 rounded-3xl" />
        <EmptyState
          title="Your cart is empty"
          description="Products you add will appear here."
          action={<Button>Browse products</Button>}
        />
      </Section>
    </Container>
  );
}
