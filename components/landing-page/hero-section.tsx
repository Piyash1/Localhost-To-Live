import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  EyeIcon,
  RocketIcon,
  SparkleIcon,
  UserIcon,
  TrendingUpIcon,
} from "lucide-react";
import Link from "next/link";
import StatsCard from "./StatsCard";

const LiveBadge = () => {
  return (
    <Badge
      variant="outline"
      className="px-4 py-2 mb-8 text-sm backdrop-blur-sm border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors"
    >
      <span className="relative flex h-2 w-2 mr-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
      </span>
      <span className="text-foreground font-medium">
        Join thousands of creators sharing their work
      </span>
    </Badge>
  );
};

const statsData = [
  {
    icon: RocketIcon,
    value: "2.5k+",
    label: "Projects Shared",
  },
  {
    icon: UserIcon,
    value: "10k+",
    label: "Active Creators",
    hasBorder: true,
  },
  {
    icon: EyeIcon,
    value: "50k+",
    label: "Monthly Visitors",
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/30">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="wrapper relative">
        <div className="flex flex-col items-center justify-center lg:py-32 py-16 text-center">
          <LiveBadge />
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight mb-6 max-w-6xl leading-tight">
            <span className="block mb-2 bg-linear-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
              Launch Your Next
            </span>
            <span className="block bg-linear-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent">
              Big Idea
            </span>
            <span className="block mt-2 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground/90">
              Discover What&apos;s Next
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mb-4 leading-relaxed font-light">
            The community platform where creators showcase their apps, AI tools, and SaaS products.
          </p>
          <p className="text-lg sm:text-xl text-muted-foreground/80 max-w-2xl mb-12 leading-relaxed">
            Real launches. Authentic builders. Genuine feedback.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-20">
            <Button 
              asChild 
              size="lg" 
              className="text-base px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 group"
            >
              <Link href="/submit" className="flex items-center gap-2">
                <SparkleIcon className="size-5 group-hover:rotate-12 transition-transform" />
                Share Your Project
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="text-base px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 group border-2"
              variant="outline"
            >
              <Link href="/explore" className="flex items-center gap-2">
                <TrendingUpIcon className="size-5" />
                Explore Projects
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 max-w-3xl w-full">
            {statsData.map((stat) => (
              <StatsCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
