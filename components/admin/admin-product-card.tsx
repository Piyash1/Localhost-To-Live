import { ProductType } from "@/types";
import { Trash2Icon, ExternalLinkIcon, UserIcon, CalendarIcon } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardDescription, CardFooter, CardTitle } from "../ui/card";
import AdminActions from "./admin-actions";
import { cn } from "@/lib/utils";

export default function AdminProductCard({
  product,
}: {
  product: ProductType;
}) {
  const statusConfig = {
    pending: {
      bg: "bg-yellow-600/10 dark:bg-yellow-500/20",
      text: "text-yellow-600 dark:text-yellow-500",
      border: "border-yellow-600/30 dark:border-yellow-500/30",
    },
    approved: {
      bg: "bg-green-500/10 dark:bg-green-500/20",
      text: "text-green-600 dark:text-green-500",
      border: "border-green-500/30 dark:border-green-500/30",
    },
    rejected: {
      bg: "bg-red-500/10 dark:bg-red-500/20",
      text: "text-red-600 dark:text-red-500",
      border: "border-red-500/30 dark:border-red-500/30",
    },
  };

  const status = (product.status as keyof typeof statusConfig) || "pending";
  const config = statusConfig[status] || statusConfig.pending;

  return (
    <Card className="border-2 hover:shadow-lg transition-all duration-200 hover:border-primary/20">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="flex-1 min-w-0 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <CardTitle className="text-xl font-bold mb-2 line-clamp-2">
                {product.name}
              </CardTitle>
              {product.tagline && (
                <CardDescription className="text-base mb-3 line-clamp-2">
                  {product.tagline}
                </CardDescription>
              )}
            </div>
            <Badge
              className={cn(
                "shrink-0 px-3 py-1 font-medium capitalize border-2",
                config.bg,
                config.text,
                config.border
              )}
            >
              {product.status}
            </Badge>
          </div>

          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {product.tags.map((tag) => (
                <Badge 
                  variant="secondary" 
                  key={tag}
                  className="text-xs font-medium"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground pt-2 border-t">
            {product.submittedBy && (
              <div className="flex items-center gap-2">
                <UserIcon className="size-4" />
                <span className="font-medium">By:</span>
                <span>{product.submittedBy}</span>
              </div>
            )}
            {product.createdAt && (
              <div className="flex items-center gap-2">
                <CalendarIcon className="size-4" />
                <span>
                  {new Intl.DateTimeFormat("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  }).format(new Date(product.createdAt.toISOString()))}
                </span>
              </div>
            )}
            {product.websiteUrl && (
              <a
                href={product.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:underline transition-colors"
              >
                <ExternalLinkIcon className="size-4" />
                <span>Visit Website</span>
              </a>
            )}
          </div>

          {product.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 pt-2">
              {product.description}
            </p>
          )}

          <CardFooter className="px-0 pb-0 pt-2">
            <Button 
              variant="outline" 
              size="sm"
              className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50"
            >
              <Trash2Icon className="size-4 mr-2" />
              Delete
            </Button>
          </CardFooter>
        </div>
        
        <div className="lg:shrink-0 lg:border-l lg:pl-6">
          <AdminActions status={product.status ?? ""} productId={product.id} />
        </div>
      </div>
    </Card>
  );
}
