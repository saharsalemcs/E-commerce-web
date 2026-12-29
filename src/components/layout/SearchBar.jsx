"use client";

import { Search } from "lucide-react";
import Form from "next/form";
import { useSearchParams } from "next/navigation";

export function SearchBar() {
  const current = useSearchParams().get("q") ?? "";

  return (
    // The key resets the input when the URL changes (back button, links).
    <Form key={current} action="/products" role="search" className="relative">
      <input
        type="search"
        name="q"
        required
        defaultValue={current}
        maxLength={100}
        aria-label="Search products"
        placeholder="What are you looking for?"
        className="bg-surface placeholder:text-muted hover:border-line focus:border-brand h-12 w-full rounded-full border border-transparent pr-14 pl-6 transition outline-none focus:bg-white"
      />
      <button
        type="submit"
        aria-label="Search"
        className="bg-brand hover:bg-brand-dark absolute top-1 right-1 grid size-10 cursor-pointer place-items-center rounded-full text-white transition"
      >
        <Search aria-hidden="true" className="size-5" />
      </button>
    </Form>
  );
}
