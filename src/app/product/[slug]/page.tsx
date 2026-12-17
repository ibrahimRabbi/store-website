import React from "react";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/catalog";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const sameCategory = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  );
  const others = PRODUCTS.filter(
    (p) => p.categorySlug !== product.categorySlug && p.id !== product.id
  );
  const relatedProducts = [...sameCategory, ...others].slice(0, 4);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
