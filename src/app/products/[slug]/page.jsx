import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import {
  categoryHref,
  getCategories,
  getProduct,
  getProducts,
} from "@/features/catalog/catalogApi";
import { NEUTRAL_TONE } from "@/features/catalog/tones";
import { HomeSection } from "@/features/home/HomeSection";
import { ProductGallery } from "@/features/products/ProductGallery";
import { ProductList } from "@/features/products/ProductList";
import { PurchasePanel } from "@/features/products/PurchasePanel";

const RELATED_COUNT = 8;

const loadProduct = async (params) => {
  const { slug } = await params;
  return (await getProduct(slug)) ?? notFound();
};

export async function generateMetadata({ params }) {
  const { title, description, images } = await loadProduct(params);
  return {
    title,
    description,
    openGraph: { title, description, images: images.slice(0, 1) },
  };
}

async function RelatedProducts({ product }) {
  const { category, slug } = product;
  // One more than needed, because this product can be among them.
  const { products } = await getProducts({
    category: category.slug,
    limit: RELATED_COUNT + 1,
  });
  const related = products
    .filter((other) => other.slug !== slug)
    .slice(0, RELATED_COUNT);

  if (related.length === 0) return null;

  return (
    <HomeSection
      id="related"
      title={`More in ${category.name}`}
      href={categoryHref(category.slug)}
      linkText="See all"
    >
      <ProductList products={related} layout="shelf" />
    </HomeSection>
  );
}

export default async function ProductPage({ params, searchParams }) {
  const product = await loadProduct(params);
  const { variant: chosenVariantId } = await searchParams;
  const { title, description, images, attributes, category, variants } =
    product;

  const categories = await getCategories();
  const tone =
    categories.find(({ slug }) => slug === category.slug)?.tone ?? NEUTRAL_TONE;

  return (
    <div className="pb-16">
      <Container className="pt-6">
        <nav aria-label="Breadcrumb" className="text-muted text-sm">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/products" className="hover:underline">
                All products
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={categoryHref(category.slug)}
                className="hover:underline"
              >
                {category.name}
              </Link>
            </li>
          </ol>
        </nav>

        <div className="mt-5 grid items-start gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <ProductGallery images={images} title={title} tone={tone} />

          <div className="space-y-6 lg:sticky lg:top-40">
            <h1 className="text-3xl font-bold text-balance sm:text-5xl">
              {title}
            </h1>
            <PurchasePanel
              key={product.slug}
              slug={product.slug}
              variants={variants}
              chosenVariantId={chosenVariantId}
            />

            {description && (
              <section className="border-line border-t pt-6">
                <h2 className="text-xl font-bold">About this product</h2>
                <p className="mt-2 max-w-prose leading-relaxed whitespace-pre-line">
                  {description}
                </p>
              </section>
            )}

            {attributes.length > 0 && (
              <section className="border-line border-t pt-6">
                <h2 className="text-xl font-bold">Details</h2>
                <dl className="mt-2">
                  {attributes.map(({ name, value }) => (
                    <div key={name} className="flex gap-4 py-1.5">
                      <dt className="text-muted w-32 shrink-0">{name}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        </div>
      </Container>

      <Suspense>
        <RelatedProducts product={product} />
      </Suspense>
    </div>
  );
}
