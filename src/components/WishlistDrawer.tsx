import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/stores/wishlistStore";
import { useCartStore } from "@/stores/cartStore";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface WishlistDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const WishlistDrawer = ({ open, onOpenChange }: WishlistDrawerProps) => {
  const { wishlist, toggleWishlist, clearWishlist } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);

  const handleMoveToCart = async (product: any) => {
    const node = product.node;
    const variant = node.variants.edges[0]?.node;
    if (!variant) return;

    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });

    toggleWishlist(product);
    toast.success("Moved to cart", { description: node.title });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full">
        <SheetHeader className="flex-shrink-0">
          <SheetTitle className="font-display flex items-center gap-2">
            <Heart className="h-5 w-5 fill-accent text-accent" /> Saved Wishlist
          </SheetTitle>
          <SheetDescription>
            {wishlist.length === 0 ? "Your wishlist is empty" : `${wishlist.length} item${wishlist.length !== 1 ? "s" : ""} saved`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col flex-1 pt-6 min-h-0">
          {wishlist.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center space-y-3">
                <Heart className="h-12 w-12 text-muted-foreground mx-auto stroke-1" />
                <p className="text-muted-foreground text-sm">No items saved in your wishlist yet</p>
                <Button variant="outline" size="sm" onClick={() => onOpenChange(false)} className="rounded-full">
                  Browse Collection
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto pr-2 min-h-0 space-y-3">
                {wishlist.map((item) => {
                  const node = item.node;
                  const image = node.images.edges[0]?.node;
                  const price = node.priceRange.minVariantPrice;

                  return (
                    <div key={node.id} className="flex gap-4 p-3 rounded-xl bg-secondary/40 border">
                      <div className="w-16 h-20 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                        {image && (
                          <img src={image.url} alt={node.title} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <Link 
                            to={`/product/${node.handle}`} 
                            onClick={() => onOpenChange(false)}
                            className="font-medium text-sm hover:underline truncate block"
                          >
                            {node.title}
                          </Link>
                          <p className="font-semibold text-xs text-accent mt-1">
                            {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-2">
                          <Button 
                            variant="default" 
                            size="sm" 
                            onClick={() => handleMoveToCart(item)} 
                            className="h-8 text-xs rounded-lg flex-1"
                          >
                            <ShoppingCart className="h-3.5 w-3.5 mr-1" /> Add to Cart
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => toggleWishlist(item)} 
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex-shrink-0 pt-4 border-t flex gap-2">
                <Button variant="outline" onClick={clearWishlist} className="w-full text-xs rounded-xl">
                  Clear Wishlist
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
