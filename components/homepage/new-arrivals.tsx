"use client";

import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="border-y border-border bg-white py-12 md:py-16">
      <Container>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">JUST IN</h2>
            <span className="rounded-[6px] border border-border bg-background px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-muted-foreground">
              NEW / 2026
            </span>
          </div>
          <Link href="/new-arrivals" className="text-sm font-medium text-primary hover:underline">
            View all →
          </Link>
        </div>
        <Carousel slidesToShow={4} className="px-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
