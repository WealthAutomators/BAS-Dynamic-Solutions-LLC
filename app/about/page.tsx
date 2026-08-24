import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Check, Layers, ShoppingBag, Zap } from "lucide-react";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] border border-border shadow-sm">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="Our Approach">
            <p>
              {company.name} was built as a modern digital marketplace — combining the precision of a
              technology platform with the usability of premium ecommerce. We curate practical products,
              smart upgrades, and everyday essentials across home, work, travel, family, and beyond.
            </p>
            <p className="mt-4">
              Based in Wichita, Kansas, we focus on modular selection, clear shopping experiences, and
              reliable finds that earn their place in daily life. Every product is chosen with purpose —
              usefulness first, noise last.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Zap, title: "Smart Selection", desc: "Products chosen for real utility across categories." },
            { icon: Layers, title: "Modular Marketplace", desc: "A broad catalog structured for fast discovery." },
            { icon: ShoppingBag, title: "Easy Shopping", desc: "Clean browse-to-checkout flows built for clarity." },
            { icon: Check, title: "Reliable Finds", desc: "Quality-checked items with transparent policies." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-[12px] border border-border bg-card p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-[8px] bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="What People Are Saying" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {testimonials.map((t) => (
              <div key={t.id} className="rounded-[12px] border border-border bg-card p-6 shadow-sm">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Explore Products</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
