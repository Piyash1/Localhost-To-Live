"use client";
import { CheckCircleIcon, XCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductType } from "@/types";
import {
  approveProductAction,
  rejectProductAction,
} from "@/lib/admin/admin-actions";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminActions({
  status,
  productId,
}: {
  status: string;
  productId: ProductType["id"];
}) {
  const [isApproving, setIsApproving] = useState(false);
  const [isRejecting, setIsRejecting] = useState(false);
  const router = useRouter();

  const handleApprove = async () => {
    setIsApproving(true);
    try {
      await approveProductAction(productId);
      router.refresh();
    } catch (error) {
      console.error("Failed to approve product:", error);
    } finally {
      setIsApproving(false);
    }
  };

  const handleReject = async () => {
    setIsRejecting(true);
    try {
      await rejectProductAction(productId);
      router.refresh();
    } catch (error) {
      console.error("Failed to reject product:", error);
    } finally {
      setIsRejecting(false);
    }
  };

  if (status !== "pending") {
    return (
      <div className="text-center">
        <p className="text-xs text-muted-foreground font-medium capitalize mb-1">
          Status
        </p>
        <p className="text-sm font-semibold capitalize">{status}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 min-w-[140px]">
      <p className="text-xs text-muted-foreground font-medium mb-2">
        Quick Actions
      </p>
      <div className="flex flex-col gap-2">
        <Button
          variant="default"
          size="sm"
          className="w-full hover:bg-green-600 hover:border-green-600 transition-colors"
          onClick={handleApprove}
          disabled={isApproving || isRejecting}
        >
          <CheckCircleIcon className="size-4 mr-2" />
          {isApproving ? "Approving..." : "Approve"}
        </Button>
        <Button
          variant="destructive"
          size="sm"
          className="w-full"
          onClick={handleReject}
          disabled={isApproving || isRejecting}
        >
          <XCircleIcon className="size-4 mr-2" />
          {isRejecting ? "Rejecting..." : "Reject"}
        </Button>
      </div>
    </div>
  );
}
