"use client";

import { featuredCollection, homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);

  return (
    <section className="border-y border-border bg-white py-12 md:py-16">
      <Container>
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              Curated Layer
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              {featuredCollection.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">{featuredCollection.description}</p>
          </div>
          <Link href="/shop" className="text-sm font-medium text-primary hover:underline">
            View all →
          </Link>
        </div>

        <Carousel slidesToShow={4} className="px-8">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              className={cn(index === 0 && "sm:scale-[1.02] sm:origin-left")}
            />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
