"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { heroModules, heroSlides } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-16 h-px w-24 bg-primary/30" />
        <div className="absolute left-[8%] top-16 h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
        <div className="absolute right-[12%] bottom-24 h-px w-16 bg-secondary/20" />
        <div className="absolute right-[12%] bottom-24 h-1.5 w-1.5 rounded-full bg-primary/40" />
      </div>

      <Container className="relative py-8 md:py-10 lg:py-12">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5 lg:min-h-[68vh]">
          <motion.div
            className="relative min-h-[360px] overflow-hidden rounded-[12px] border border-border bg-secondary md:min-h-[440px] lg:col-span-7 lg:min-h-0"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Image
              src={slide.image}
              alt="BAS curated collection"
              fill
              priority
              className="object-cover opacity-80"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-secondary/15" />

            <div className="absolute left-4 top-4 md:left-6 md:top-6">
              <span className="inline-flex items-center gap-2 rounded-[6px] border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-white backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                BAS / CURATED COLLECTION
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-5 md:p-8 lg:p-10">
              <h1 className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-white whitespace-pre-line sm:text-4xl md:text-5xl lg:text-[3.25rem]">
                {slide.headline}
              </h1>
              <p className="mt-3 max-w-md text-sm text-white/80 md:text-base">{slide.description}</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Button asChild className="font-semibold tracking-wide">
                  <Link href={slide.ctaLink}>{slide.ctaText}</Link>
                </Button>
                {slide.secondaryCtaText && slide.secondaryCtaLink && (
                  <Button
                    asChild
                    variant="outline"
                    className="border-white/35 bg-transparent font-semibold tracking-wide text-white hover:bg-white hover:text-secondary"
                  >
                    <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5 lg:grid-rows-2">
            {heroModules.map((mod, i) => (
              <motion.div
                key={mod.id}
                className="h-full"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              >
                <Link
                  href={mod.href}
                  className="group relative flex h-full min-h-[150px] flex-col overflow-hidden rounded-[12px] border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md lg:min-h-0"
                >
                  <div className="relative min-h-[100px] flex-1">
                    <Image
                      src={mod.image}
                      alt={mod.category}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 md:p-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                          {mod.category}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-white">{mod.label}</p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-white text-secondary transition-colors group-hover:bg-primary group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
