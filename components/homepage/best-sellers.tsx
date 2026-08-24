"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice, calculateDiscount } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { cn } from "@/lib/utils";

export function BestSellers() {
  const products = getProductsBySlugs(homepageBestsellerSlugs).slice(0, 5);
  const featured = products[0];
  const supporting = products.slice(1, 5);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState<(typeof products)[0] | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  if (!featured) return null;

  const handleAdd = (product: (typeof products)[0]) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <section className="border-y border-border bg-white py-12 md:py-16">
      <Container>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              Performance Layer
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">TOP PERFORMERS</h2>
          </div>
          <Link href="/best-sellers" className="text-sm font-medium text-primary hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <motion.div
            className="group relative overflow-hidden rounded-[12px] border border-border bg-card lg:col-span-5"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={featured.images[0]}
                alt={featured.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              {featured.salePrice && (
                <Badge variant="sale" className="absolute left-3 top-3">
                  -{calculateDiscount(featured.price, featured.salePrice)}%
                </Badge>
              )}
              <div className="absolute right-3 top-3 flex flex-col gap-2">
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-9 w-9 shadow-sm"
                  onClick={() => toggleWishlist(featured.id)}
                  aria-label="Wishlist"
                >
                  <Heart className={cn("h-4 w-4", isInWishlist(featured.id) && "fill-accent text-accent")} />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-9 w-9 shadow-sm"
                  onClick={() => setQuickViewProduct(featured)}
                  aria-label="Quick view"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="p-5">
              <Link href={`/product/${featured.slug}`}>
                <h3 className="font-display text-lg font-semibold hover:text-primary">{featured.name}</h3>
              </Link>
              <StarRating rating={featured.rating} reviews={featured.reviews} />
              <div className="mt-2 flex items-center gap-2">
                {featured.salePrice ? (
                  <>
                    <span className="font-semibold text-highlight">{formatPrice(featured.salePrice)}</span>
                    <span className="text-sm text-muted-foreground line-through">{formatPrice(featured.price)}</span>
                  </>
                ) : (
                  <span className="font-semibold">{formatPrice(featured.price)}</span>
                )}
              </div>
              <Button className="mt-4 w-full" onClick={() => handleAdd(featured)}>
                {addedId === featured.id ? (
                  <>
                    <Check className="h-4 w-4" /> Added
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" /> Add to Cart
                  </>
                )}
              </Button>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
            {supporting.map((product, i) => (
              <motion.div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-border bg-card transition-shadow hover:shadow-md"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <Link href={`/product/${product.slug}`}>
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                  </Link>
                  {product.salePrice && (
                    <Badge variant="sale" className="absolute left-2 top-2">
                      -{calculateDiscount(product.price, product.salePrice)}%
                    </Badge>
                  )}
                  <div className="absolute right-2 top-2 flex flex-col gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => toggleWishlist(product.id)}
                    >
                      <Heart className={cn("h-3.5 w-3.5", isInWishlist(product.id) && "fill-accent text-accent")} />
                    </Button>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setQuickViewProduct(product)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-1 p-3">
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="line-clamp-2 text-sm font-medium hover:text-primary">{product.name}</h3>
                  </Link>
                  <StarRating rating={product.rating} showCount={false} size="sm" />
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <span className="text-sm font-semibold">
                      {formatPrice(product.salePrice ?? product.price)}
                    </span>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => handleAdd(product)}>
                      {addedId === product.id ? <Check className="h-4 w-4 text-accent" /> : <ShoppingBag className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          open={!!quickViewProduct}
          onOpenChange={(open) => !open && setQuickViewProduct(null)}
        />
      )}
    </section>
  );
}
