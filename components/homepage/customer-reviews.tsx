"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  const featured = testimonials[0];
  const rest = testimonials.slice(1, 5);

  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            WHAT PEOPLE ARE SAYING
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <motion.div
            className="rounded-[12px] border border-border bg-white p-6 md:p-8 lg:col-span-5"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <StarRating rating={featured.rating} showCount={false} size="md" />
            <p className="mt-5 font-display text-xl font-medium leading-relaxed text-foreground md:text-2xl">
              &ldquo;{featured.text}&rdquo;
            </p>
            <div className="mt-6 border-t border-border pt-4">
              <p className="font-semibold">{featured.name}</p>
              <p className="text-sm text-muted-foreground">{featured.location}</p>
              {featured.product && (
                <p className="mt-1 text-xs font-medium text-accent">Purchased: {featured.product}</p>
              )}
            </div>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {rest.map((t, i) => (
              <motion.div
                key={t.id}
                className="rounded-[12px] border border-border bg-card p-5 transition-shadow hover:shadow-md"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-semibold">{t.name}</p>
                {t.product && <p className="text-xs text-accent">{t.product}</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
