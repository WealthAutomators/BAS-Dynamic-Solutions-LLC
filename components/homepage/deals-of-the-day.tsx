"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { dealsEndTime, homepageDealsSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { formatPrice, calculateDiscount } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { Button } from "@/components/ui/button";

export function DealsOfTheDay() {
  const deals = getProductsBySlugs(homepageDealsSlugs);
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  return (
    <section className="bg-secondary py-12 md:py-16">
      <Container>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-highlight animate-pulse-dot" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                Live Dashboard
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
              LIVE DEALS
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-white/60">Ends in</span>
            <CountdownTimer endTime={dealsEndTime} variant="light" />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((product, i) => {
            const discount = product.salePrice
              ? calculateDiscount(product.price, product.salePrice)
              : 0;
            return (
              <motion.div
                key={product.id}
                className="flex gap-4 rounded-[12px] border border-white/10 bg-white/5 p-3 backdrop-blur-sm transition-colors hover:bg-white/10"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[8px]"
                >
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/product/${product.slug}`}>
                      <h3 className="line-clamp-2 text-sm font-semibold text-white hover:text-primary">
                        {product.name}
                      </h3>
                    </Link>
                    {discount > 0 && (
                      <span className="shrink-0 rounded-[6px] bg-highlight px-2 py-0.5 text-[10px] font-bold text-white">
                        -{discount}%
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">
                      {formatPrice(product.salePrice ?? product.price)}
                    </span>
                    {product.salePrice && (
                      <span className="text-xs text-white/40 line-through">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </div>
                  <Button
                    size="sm"
                    className="mt-auto w-fit"
                    onClick={() => {
                      addToCart(product);
                      setAddedId(product.id);
                      setTimeout(() => setAddedId(null), 1400);
                    }}
                  >
                    {addedId === product.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
