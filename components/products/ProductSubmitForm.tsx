"use client";

import { Loader2, SparkleIcon } from "lucide-react";
import { FormField } from "../forms/FormField";
import { Button } from "../ui/button";
import { addProductAction } from "@/lib/products/product-actions";
import { useActionState } from "react";

const initialState: FormState = {
  success: false,
  message: "",
};

type FormState = {
  success: boolean;
  error?: Record<string, string[]>;
  message: string;
};

export default function ProductSubmitForm() {
  const [state, formAction, isPending] = useActionState<FormState, FormData>(
    addProductAction,
    initialState
  );

  const { error, message, success } = state;

  return (
    <form action={formAction} className="space-y-6">
      <FormField
        label="Product Name"
        name="name"
        id="name"
        placeholder="Product Name"
        required
        onChange={() => {}}
        error={error?.name}
      />
      <FormField
        label="Slug"
        name="slug"
        id="slug"
        placeholder="Product Slug"
        required
        onChange={() => {}}
        error={error?.slug}
        helperText="URL-friendly version of the product name"
      />
      <FormField
        label="Tagline"
        name="tagline"
        id="tagline"
        placeholder="Product Tagline"
        required
        onChange={() => {}}
        error={error?.tagline}
      />
      <FormField
        label="Description"
        name="description"
        id="description"
        placeholder="Product Description"
        required
        onChange={() => {}}
        error={error?.description}
        textarea
      />
      <FormField
        label="Website URL"
        name="websiteUrl"
        id="websiteUrl"
        placeholder="Product Website URL"
        required
        onChange={() => {}}
        error={error?.websiteUrl}
        helperText="URL of the product website"
      />
      <FormField
        label="Tags"
        name="tags"
        id="tags"
        placeholder="Product Tags"
        required
        onChange={() => {}}
        error={error?.tags}
        helperText="Comma separated list of tags(e.g. tag1, tag2, tag3)"
      />
      <Button type="submit" size="lg" className="w-full">
        {isPending ? (
          <Loader2 className="size-4 mr-2 animate-spin" />
        ) : (
          "Submit Product"
        )}
        <SparkleIcon className="size-4" />
      </Button>
    </form>
  );
}
