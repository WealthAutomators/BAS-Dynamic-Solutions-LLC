"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { lifestyleCards } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function ShopByLifestyle() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            BUILT AROUND YOUR DAY
          </h2>
          <p className="mt-2 text-muted-foreground">Shop by the moments that matter most.</p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[180px] lg:gap-4">
          {lifestyleCards.map((card, i) => (
            <motion.div
              key={card.id}
              className={cn(card.span)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                href={card.href}
                className="group relative flex h-full min-h-[180px] overflow-hidden rounded-[12px] border border-border"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-transparent" />
                <div className="relative mt-auto flex w-full items-end justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">{card.title}</h3>
                    <p className="mt-1 max-w-xs text-sm text-white/75">{card.description}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-white text-secondary transition-colors group-hover:bg-primary group-hover:text-white">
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
