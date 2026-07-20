import { useState } from "react";
import { ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart, Star, Check, ExternalLink, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface QuickViewModalProps {
  product: ShopifyProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const QuickViewModal = ({ product, open, onOpenChange }: QuickViewModalProps) => {
  if (!product) return null;

  const { node } = product;
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);

  const images = node.images.edges;
  const variant = node.variants.edges[selectedVariantIdx]?.node || node.variants.edges[0]?.node;
  const price = variant?.price || node.priceRange.minVariantPrice;
  const isWishlisted = isInWishlist(node.id);

  const handleAddToCart = async () => {
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Added to cart", { description: node.title, position: "top-center" });
    onOpenChange(false);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
    if (isWishlisted) {
      toast.info("Removed from Wishlist", { description: node.title });
    } else {
      toast.success("Saved to Wishlist ❤️", { description: node.title });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto p-6 rounded-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Images */}
          <div className="space-y-3">
            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-secondary border">
              {images[selectedImgIdx]?.node ? (
                <img
                  src={images[selectedImgIdx].node.url}
                  alt={images[selectedImgIdx].node.altText || node.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">No image</div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImgIdx(i)}
                    className={`w-14 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      i === selectedImgIdx ? "border-accent" : "border-transparent opacity-70"
                    }`}
                  >
                    <img src={img.node.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start gap-2 mb-2">
                <div>
                  <h3 className="font-display text-xl font-bold">{node.title}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-amber-500 font-semibold mt-1">
                    <Star className="h-3.5 w-3.5 fill-amber-500" />
                    <span>4.9 / 5.0</span>
                    <span className="text-muted-foreground font-normal">(42 reviews)</span>
                  </div>
                </div>
                <button
                  onClick={handleWishlistToggle}
                  className={`h-9 w-9 rounded-full flex items-center justify-center border transition-all ${
                    isWishlisted ? "bg-rose-50 border-rose-200 text-rose-500" : "hover:bg-secondary"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
                </button>
              </div>

              <p className="text-xl font-bold text-accent mb-4 tabular-nums">
                {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
              </p>

              {node.options && node.options.map((option) => (
                <div key={option.name} className="mb-4">
                  <label className="text-xs font-semibold text-muted-foreground uppercase mb-2 block">
                    {option.name}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {option.values.map((val) => {
                      const isSelected = variant?.selectedOptions.some(
                        (so) => so.name === option.name && so.value === val
                      );
                      return (
                        <button
                          key={val}
                          onClick={() => {
                            const idx = node.variants.edges.findIndex((v) =>
                              v.node.selectedOptions.some((so) => so.name === option.name && so.value === val)
                            );
                            if (idx >= 0) setSelectedVariantIdx(idx);
                          }}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                            isSelected
                              ? "border-foreground bg-foreground text-background"
                              : "border-border hover:border-foreground/50"
                          }`}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                {node.description}
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t">
              <Button
                variant="hero"
                onClick={handleAddToCart}
                disabled={isLoading || !variant?.availableForSale}
                className="w-full py-5 rounded-xl text-xs font-semibold"
              >
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart</>}
              </Button>
              
              <Button variant="ghost" size="sm" asChild className="w-full text-xs text-muted-foreground">
                <Link to={`/product/${node.handle}`} onClick={() => onOpenChange(false)}>
                  View Full Product Page <ExternalLink className="h-3 w-3 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
