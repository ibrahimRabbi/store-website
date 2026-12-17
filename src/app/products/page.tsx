import React, { Suspense } from "react";
import ProductsBrowser from "@/components/ProductsBrowser";

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12">
          <div className="h-40 rounded-3xl bg-[#f1f2f5] animate-pulse mb-6" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="h-80 rounded-2xl bg-[#f1f2f5] animate-pulse" />
            ))}
          </div>
        </div>
      }
    >
      <ProductsBrowser />
    </Suspense>
  );
}
