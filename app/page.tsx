import FeaturedProducts from "@/components/landing-page/FeaturedProducts";
import HeroSection from "@/components/landing-page/hero-section";
import RecentlyLaunchedProducts from "@/components/landing-page/RecentlyLaunchedProducts";
import RecentlyLaunchedProductsSkeleton from "@/components/landing-page/RecentlyLaunchedProductsSkeleton";
import { Suspense } from "react";

export default function Home() {
  return (
    <div>
      <HeroSection />

      <FeaturedProducts />

      <Suspense fallback={<RecentlyLaunchedProductsSkeleton />}>
        <RecentlyLaunchedProducts />
      </Suspense>
    </div>
  );
}
