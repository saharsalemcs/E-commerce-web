"use client";

import { ArrowRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { buttonClass } from "@/components/ui/Button";
import { ProductImage } from "@/features/products/ProductImage";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

const SLIDE_MS = 5000;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// `stalls` are categories, each with one product to show.
export function Hero({ stalls }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const count = stalls.length;

  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = setInterval(() => {
      if (!prefersReducedMotion()) setActive((i) => (i + 1) % count);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [playing, count]);

  const current = stalls[active];

  return (
    <section
      style={{ backgroundColor: current?.tone }}
      className="bg-surface transition-colors duration-700"
    >
      <div aria-hidden="true" className="awning" />

      <Container className="grid items-center gap-x-8 pt-8 pb-6 md:grid-cols-2 md:pt-6">
        <div className="animate-rise space-y-6">
          <h1 className="text-5xl leading-[0.95] font-extrabold text-balance sm:text-6xl lg:text-7xl">
            The whole market, at your door
          </h1>
          <p className="max-w-sm text-lg">
            Pick what you like and pay in cash when it arrives.
          </p>
          <Link href="/products" className={buttonClass({ size: "lg" })}>
            Shop all products
            <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        </div>

        {current && (
          <div className="relative h-72 sm:h-96 lg:h-[27rem]">
            {stalls.map(({ slug, product }, index) => (
              <ProductImage
                key={slug}
                src={product.image}
                alt=""
                className={cn(
                  "absolute inset-0 h-full w-full p-2 transition duration-700 ease-out",
                  index === active
                    ? "scale-100 opacity-100"
                    : "translate-x-10 scale-85 opacity-0",
                )}
              />
            ))}
            <Link
              href={`/products/${current.product.slug}`}
              className="absolute right-0 bottom-2 max-w-60 rounded-2xl bg-white px-4 py-3 shadow-lg transition hover:-translate-y-0.5"
            >
              <span className="line-clamp-1 text-sm">
                {current.product.title}
              </span>
              <span className="text-lg font-bold">
                {formatPrice(current.product.priceMin)}
              </span>
            </Link>
          </div>
        )}
      </Container>

      {count > 1 && (
        <Container className="flex items-center gap-3 pb-6">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause the slideshow" : "Play the slideshow"}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white"
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-4" />
            ) : (
              <Play aria-hidden="true" className="size-4" />
            )}
          </button>
          <ul className="flex [scrollbar-width:none] gap-2 overflow-x-auto p-1">
            {stalls.map(({ slug, name }, index) => (
              <li key={slug}>
                <button
                  type="button"
                  aria-pressed={index === active}
                  onClick={() => {
                    setActive(index);
                    setPlaying(false);
                  }}
                  className={cn(
                    "h-11 cursor-pointer rounded-full px-5 text-sm font-semibold whitespace-nowrap transition",
                    index === active
                      ? "bg-ink text-white"
                      : "bg-white/55 hover:bg-white",
                  )}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </Container>
      )}
    </section>
  );
}
