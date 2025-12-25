import SectionHeader from "@/components/common/SectionHeader";
import ProductSubmitForm from "@/components/products/ProductSubmitForm";
import { SparkleIcon } from "lucide-react";
import { Suspense } from "react";

export default function SubmitPage() {
  return (
    <section className="py-20">
      <div className="wrapper">
        <div className="mb-12">
          <SectionHeader
            title="Submit your Product"
            icon={SparkleIcon}
            description="Add your product to our store"
          />
        </div>
        <div className="max-w-2xl mx-auto">
          <Suspense
            fallback={<div className="text-center">Loading form...</div>}
          >
            <ProductSubmitForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
