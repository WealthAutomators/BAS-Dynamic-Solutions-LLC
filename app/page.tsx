import { HeroBanner } from "@/components/homepage/hero-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { SmartPicks } from "@/components/homepage/smart-picks";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { ShopByLifestyle } from "@/components/homepage/shop-by-lifestyle";
import { BestSellers } from "@/components/homepage/best-sellers";
import { DealsOfTheDay } from "@/components/homepage/deals-of-the-day";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { WhyBas } from "@/components/homepage/why-bas";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryCarousel />
      <FeaturedCollection />
      <SmartPicks />
      <NewArrivals />
      <ShopByLifestyle />
      <BestSellers />
      <DealsOfTheDay />
      <CustomerReviews />
      <WhyBas />
      <Newsletter />
    </>
  );
}
