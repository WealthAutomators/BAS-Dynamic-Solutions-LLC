"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const spanMap: Record<string, string> = {
  electronics: "md:col-span-2 md:row-span-2",
  "home-kitchen": "md:col-span-2",
  workspace: "",
  bathroom: "",
  beauty: "md:col-span-2",
  family: "",
  sports: "",
  outdoor: "md:col-span-2",
  pets: "",
  travel: "",
  wellness: "md:col-span-2",
  "toys-games": "",
};

export function CategoryCarousel() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            EXPLORE BY CATEGORY
          </h2>
          <Link href="/categories" className="hidden text-sm font-medium text-primary hover:underline sm:inline">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:auto-rows-[140px]">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              className={cn(spanMap[category.slug] || "")}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: (index % 6) * 0.04 }}
            >
              <Link
                href={`/categories/${category.slug}`}
                className="group relative flex h-full min-h-[130px] overflow-hidden rounded-[12px] border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/35 to-transparent" />
                <div className="relative mt-auto flex w-full items-end justify-between gap-2 p-3 md:p-4">
                  <div>
                    <p className="font-display text-sm font-semibold text-white md:text-base">
                      {category.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/70">
                      {category.productCount} products
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-primary">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
