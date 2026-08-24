"use client";

import { Check, ShoppingBag, Sparkles, Wallet } from "lucide-react";
import { motion } from "framer-motion";
import { whyBas } from "@/data/homepage";
import { Container } from "@/components/ui/container";

const iconMap = {
  spark: Sparkles,
  value: Wallet,
  cart: ShoppingBag,
  check: Check,
};

export function WhyBas() {
  return (
    <section className="border-y border-border bg-white py-12 md:py-16">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">WHY BAS?</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyBas.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] || Check;
            return (
              <motion.div
                key={item.id}
                className="rounded-[12px] border border-border bg-background p-6 transition-shadow hover:shadow-md"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[8px] border border-border bg-white">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
