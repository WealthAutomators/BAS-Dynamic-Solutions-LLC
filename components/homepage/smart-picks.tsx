"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { homepageSmartPickSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/ui/star-rating";

export function SmartPicks() {
  const picks = getProductsBySlugs(homepageSmartPickSlugs);
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);
  const featured = picks[0];

  if (!featured) return null;

  const handleAdd = (id: string, product: (typeof picks)[0]) => {
    addToCart(product);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            SMART PICKS FOR REAL LIFE
          </h2>
          <p className="mt-2 text-muted-foreground">
            Useful products, thoughtful upgrades and everyday tools selected with purpose.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <motion.div
            className="relative min-h-[320px] overflow-hidden rounded-[12px] border border-border md:min-h-[420px]"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <Image
              src="/banners/smart-picks.jpg"
              alt="Smart picks"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
            <div className="absolute bottom-0 p-6 md:p-8">
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Recommendation Engine
              </span>
              <p className="mt-2 font-display text-xl font-semibold text-white md:text-2xl">
                Systems that simplify the day
              </p>
            </div>
          </motion.div>

          <div className="flex min-w-0 flex-col gap-3">
            {picks.map((product, i) => (
              <motion.div
                key={product.id}
                className="flex min-w-0 items-center gap-3 sm:gap-4 rounded-[12px] border border-border bg-card p-3 transition-shadow hover:shadow-md"
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[8px] border border-border"
                >
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="truncate text-sm font-semibold hover:text-primary">{product.name}</h3>
                  </Link>
                  <StarRating rating={product.rating} reviews={product.reviews} size="sm" />
                  <p className="mt-1 text-sm font-semibold">
                    {formatPrice(product.salePrice ?? product.price)}
                  </p>
                </div>
                <Button
                  size="sm"
                  className="shrink-0"
                  onClick={() => handleAdd(product.id, product)}
                  aria-label={`Add ${product.name} to cart`}
                >
                  {addedId === product.id ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
