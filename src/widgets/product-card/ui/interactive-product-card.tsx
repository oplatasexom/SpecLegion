import { ProductCard } from "@/entities/product/ui/product-card";
import { AddToCartButton } from "@/features/cart/ui/add-to-cart-button";
import { CollectionToggle } from "@/features/collections/ui/collection-toggle";
import type { ProductSummary } from "@/shared/api/types";

export function InteractiveProductCard({ product }: { product: ProductSummary }) {
  return (
    <ProductCard
      product={product}
      favoriteSlot={
        <CollectionToggle kind="favorites" productId={product.id} variant="card" />
      }
      cartSlot={
        <AddToCartButton
          variantId={product.variantId}
          stockCount={product.stockCount}
          inStock={product.inStock}
          productId={product.id}
          title={product.title}
        />
      }
    />
  );
}
