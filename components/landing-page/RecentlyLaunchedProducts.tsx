import { CalendarIcon, RocketIcon, ArrowUpRightIcon } from "lucide-react";
import SectionHeader from "../common/SectionHeader";
import ProductCard from "../products/ProductCard";
import EmptyState from "../common/EmptyState";
import { getRecentlyLaunchedProducts } from "@/lib/products/product-select";
import { Button } from "../ui/button";
import Link from "next/link";

export default async function RecentlyLaunchedProducts() {
  const recentlyLaunchedProducts = await getRecentlyLaunchedProducts();

  return (
    <section className="py-24 bg-background">
      <div className="wrapper">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <div className="flex-1">
            <SectionHeader
              title="Recently Launched"
              icon={RocketIcon}
              description="Discover the latest products from our community"
            />
          </div>
          <Button 
            variant="outline" 
            asChild 
            className="hidden sm:flex group hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Link href="/explore" className="flex items-center gap-2">
              Explore More
              <ArrowUpRightIcon className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {recentlyLaunchedProducts.length > 0 ? (
          <div className="grid-wrapper">
            {recentlyLaunchedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            message="No products launched in the last week. Check back soon for new launches!"
            icon={CalendarIcon}
          />
        )}
      </div>
    </section>
  );
}
