import { useState } from "react";
import { Link } from "react-router-dom";
import { ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { Button } from "@/components/ui/button";
import { QuickViewModal } from "./QuickViewModal";
import { ShoppingCart, Loader2, Heart, Star, Eye } from "lucide-react";
import { toast } from "sonner";

interface ProductCardProps {
  product: ShopifyProduct;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  
  const { node } = product;
  const image = node.images.edges[0]?.node;
  const variant = node.variants.edges[0]?.node;
  const price = node.priceRange.minVariantPrice;
  const isWishlisted = isInWishlist(node.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (isWishlisted) {
      toast.info("Removed from Wishlist", { description: node.title });
    } else {
      toast.success("Saved to Wishlist ❤️", { description: node.title });
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true);
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Added to cart", {
      description: node.title,
      position: "top-center",
    });
  };

  return (
    <>
      <Link
        to={`/product/${node.handle}`}
        className="group block"
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary/50 mb-3 border shadow-sm transition-all duration-300 group-hover:shadow-md">
          {image ? (
            <img
              src={image.url}
              alt={image.altText || node.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No image
            </div>
          )}

          {/* Action buttons top bar */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
            <button
              onClick={handleWishlistToggle}
              className={`h-8 w-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-sm ${
                isWishlisted 
                  ? "bg-white text-rose-500 dark:bg-zinc-900" 
                  : "bg-background/70 text-foreground hover:bg-background hover:scale-110"
              }`}
              title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
            </button>

            <button
              onClick={handleQuickView}
              className="h-8 w-8 rounded-full flex items-center justify-center bg-background/70 text-foreground hover:bg-background hover:scale-110 backdrop-blur-md transition-all shadow-sm"
              title="Quick View"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Add overlay */}
          <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <Button
              variant="default"
              size="sm"
              className="w-full rounded-xl text-xs font-semibold shadow-md py-4"
              onClick={handleAddToCart}
              disabled={isLoading || !variant?.availableForSale}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <ShoppingCart className="h-3.5 w-3.5 mr-1.5" />
                  Add to Cart
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="px-1">
          <div className="flex items-center gap-1 text-[11px] text-amber-500 mb-1 font-semibold">
            <Star className="h-3 w-3 fill-amber-500" />
            <span>4.9</span>
            <span className="text-muted-foreground font-normal">(42 reviews)</span>
          </div>
          <h3 className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors truncate">
            {node.title}
          </h3>
          <p className="text-sm font-bold text-accent mt-0.5 tabular-nums">
            {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
          </p>
        </div>
      </Link>

      <QuickViewModal product={product} open={quickViewOpen} onOpenChange={setQuickViewOpen} />
    </>
  );
};
