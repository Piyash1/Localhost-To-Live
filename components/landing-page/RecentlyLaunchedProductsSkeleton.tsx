import { RocketIcon } from "lucide-react";
import SectionHeader from "../common/SectionHeader";
import ProductCardSkeleton from "../products/ProductCardSkeleton";

export default function RecentlyLaunchedProductsSkeleton() {
  return (
    <section className="py-20">
      <div className="wrapper space-y-8">
        <SectionHeader
          title="Recently Launched"
          icon={RocketIcon}
          description="Discover the latest products from our community"
        />

        <div className="grid-wrapper">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
