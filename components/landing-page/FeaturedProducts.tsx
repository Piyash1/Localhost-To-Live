"use cache";

import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import SectionHeader from "../common/SectionHeader";
import { Button } from "../ui/button";
import Link from "next/link";
import ProductCard from "../products/ProductCard";
import { getFeaturedProducts } from "@/lib/products/product-select";
import EmptyState from "../common/EmptyState";

export default async function FeaturedProducts() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <section className="py-24 bg-linear-to-b from-muted/20 via-background to-background">
      <div className="wrapper">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <div className="flex-1">
            <SectionHeader
              title="Featured Today"
              icon={StarIcon}
              description="Top picks from our community this week"
            />
          </div>
          <Button 
            variant="outline" 
            asChild 
            className="hidden sm:flex group hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Link href="/explore" className="flex items-center gap-2">
              View All 
              <ArrowUpRightIcon className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </Button>
        </div>
        {featuredProducts.length > 0 ? (
          <div className="grid-wrapper">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            message="No featured products yet. Be the first to get featured!"
            icon={StarIcon}
          />
        )}
      </div>
    </section>
  );
}
