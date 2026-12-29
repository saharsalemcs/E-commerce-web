import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { buttonClass } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { ActiveFilters } from "@/features/catalog/ActiveFilters";
import { getCategories, getProducts } from "@/features/catalog/catalogApi";
import { FilterPanel } from "@/features/catalog/FilterPanel";
import { filtersHref, parseFilters } from "@/features/catalog/productFilters";
import { SortSelect } from "@/features/catalog/SortSelect";
import { NEUTRAL_TONE } from "@/features/catalog/tones";
import {
  ProductList,
  ProductListSkeleton,
} from "@/features/products/ProductList";

const PAGE_SIZE = 12;

const loadPage = async (searchParams) => {
  const filters = parseFilters(await searchParams);
  const categories = await getCategories();
  const category = categories.find(({ slug }) => slug === filters.category);

  const title = filters.q
    ? `Results for "${filters.q}"`
    : (category?.name ?? "All products");

  return { filters, categories, category, title };
};

export async function generateMetadata({ searchParams }) {
  const { title } = await loadPage(searchParams);
  return { title };
}

async function Results({ filters }) {
  const { products, meta } = await getProducts({
    ...filters,
    limit: PAGE_SIZE,
  });

  if (products.length === 0) {
    const pastTheEnd = meta.total > 0;
    return (
      <EmptyState
        title={pastTheEnd ? "There is no such page" : "Nothing matches"}
        description={
          pastTheEnd
            ? "This list has fewer pages than that."
            : "Try another word, or remove some filters."
        }
        action={
          <Link
            href={pastTheEnd ? filtersHref(filters) : "/products"}
            className={buttonClass()}
          >
            {pastTheEnd ? "Go to the first page" : "See all products"}
          </Link>
        }
      />
    );
  }

  const first = (meta.page - 1) * meta.limit + 1;

  return (
    <div className="space-y-10">
      <p role="status" className="text-muted text-sm">
        Showing {first} to {first + products.length - 1} of {meta.total}
      </p>
      <ProductList products={products} layout="catalog" />
      <Pagination
        page={meta.page}
        totalPages={meta.totalPages}
        hrefFor={(page) => filtersHref(filters, { page })}
      />
    </div>
  );
}

export default async function ProductsPage({ searchParams }) {
  const { filters, categories, category, title } = await loadPage(searchParams);

  return (
    <>
      <div style={{ backgroundColor: category?.tone ?? NEUTRAL_TONE }}>
        {category && <div aria-hidden="true" className="awning" />}
        <Container className="py-8 sm:py-10">
          <h1 className="text-4xl font-extrabold break-words sm:text-6xl">
            {title}
          </h1>
        </Container>
      </div>

      <Container className="grid gap-8 pt-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
        <FilterPanel filters={filters} categories={categories} />
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SortSelect filters={filters} />
            <ActiveFilters filters={filters} categoryName={category?.name} />
          </div>
          {/* The key shows the skeleton again whenever a filter changes. */}
          <Suspense
            key={filtersHref(filters, { page: filters.page })}
            fallback={<ProductListSkeleton count={8} layout="catalog" />}
          >
            <Results filters={filters} />
          </Suspense>
        </div>
      </Container>
    </>
  );
}
