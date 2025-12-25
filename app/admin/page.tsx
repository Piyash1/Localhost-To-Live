import AdminProductCard from "@/components/admin/admin-product-card";
import StatsCard from "@/components/admin/stats-card";
import EmptyState from "@/components/common/EmptyState";
import SectionHeader from "@/components/common/SectionHeader";
import { getAllProducts } from "@/lib/products/product-select";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { 
  InboxIcon, 
  ShieldIcon, 
  ClockIcon, 
  PackageIcon
} from "lucide-react";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function AdminContent() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const response = await clerkClient();
  const user = await response.users.getUser(userId!);

  const metadata = user.publicMetadata;
  const isAdmin = metadata?.isAdmin ?? false;

  if (!isAdmin) {
    redirect("/");
  }

  const allProducts = await getAllProducts();
  const approvedProducts = allProducts.filter(
    (product) => product.status === "approved"
  );
  const pendingProducts = allProducts.filter(
    (product) => product.status === "pending"
  );
  const rejectedProducts = allProducts.filter(
    (product) => product.status === "rejected"
  );

  return (
    <>
      <div className="mb-8">
        <SectionHeader
          title="Product Admin"
          icon={ShieldIcon}
          description="Review and manage submitted products"
        />
      </div>
      
      <div className="mb-10">
        <StatsCard
          approved={approvedProducts.length}
          pending={pendingProducts.length}
          rejected={rejectedProducts.length}
          all={allProducts.length}
        />
      </div>

      {pendingProducts.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b">
            <div className="p-2 rounded-lg bg-yellow-500/10">
              <ClockIcon className="size-5 text-yellow-600 dark:text-yellow-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                Pending Review
                <span className="text-base font-normal text-muted-foreground">
                  ({pendingProducts.length})
                </span>
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Products awaiting your approval
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {pendingProducts.map((product) => (
              <AdminProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {pendingProducts.length === 0 && (
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b">
            <div className="p-2 rounded-lg bg-yellow-500/10">
              <ClockIcon className="size-5 text-yellow-600 dark:text-yellow-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Pending Review</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Products awaiting your approval
              </p>
            </div>
          </div>
          <EmptyState
            message="No pending products to review"
            icon={InboxIcon}
          />
        </section>
      )}

      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6 pb-3 border-b">
          <div className="p-2 rounded-lg bg-primary/10">
            <PackageIcon className="size-5 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              All Products
              <span className="text-base font-normal text-muted-foreground">
                ({allProducts.length})
              </span>
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Complete product inventory
            </p>
          </div>
        </div>
        <div className="space-y-4">
          {allProducts.length === 0 ? (
            <EmptyState
              message="No products found"
              icon={PackageIcon}
            />
          ) : (
            allProducts.map((product) => (
              <AdminProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>
    </>
  );
}

function LoadingFallback() {
  return (
    <div className="py-20">
      <div className="wrapper">
        <div className="mb-12">
          <SectionHeader
            title="Product Admin"
            icon={ShieldIcon}
            description="Review and manage submitted products"
          />
        </div>
        <div className="text-center py-12 text-muted-foreground">
          Loading admin dashboard...
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <div className="py-20">
      <div className="wrapper">
        <Suspense fallback={<LoadingFallback />}>
          <AdminContent />
        </Suspense>
      </div>
    </div>
  );
}
