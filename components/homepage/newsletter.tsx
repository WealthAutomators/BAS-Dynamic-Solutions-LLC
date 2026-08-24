"use client";

import { useState } from "react";
import { newsletter } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-[12px] bg-secondary px-6 py-12 md:px-16 md:py-16">
          <div className="pointer-events-none absolute right-8 top-8 h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
          <div className="pointer-events-none absolute right-16 top-8 h-px w-20 bg-white/15" />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
              {newsletter.title}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-white/70">{newsletter.description}</p>
            {submitted ? (
              <p className="mt-8 text-sm font-medium text-accent">You&apos;re on the list. Welcome aboard.</p>
            ) : (
              <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <Input
                  type="email"
                  placeholder={newsletter.placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 border-white/15 bg-white/10 text-white placeholder:text-white/45"
                />
                <Button type="submit" size="lg" className="shrink-0 font-semibold">
                  {newsletter.buttonText}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
