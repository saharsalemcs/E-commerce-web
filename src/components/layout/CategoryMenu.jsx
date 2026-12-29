import { categoryHref, getCategories } from "@/features/catalog/catalogApi";
import { NEUTRAL_TONE } from "@/features/catalog/tones";
import { CategoryLinks } from "./CategoryLinks";

export async function CategoryMenu() {
  // The menu must never take the whole page down with it.
  const categories = await getCategories().catch(() => []);

  const links = [
    { href: "/products", slug: null, name: "All products", tone: NEUTRAL_TONE },
    ...categories.map(({ slug, name, tone }) => ({
      href: categoryHref(slug),
      slug,
      name,
      tone,
    })),
  ];

  return <CategoryLinks links={links} />;
}
