import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ShoppingCart, Minus, Plus, Trash2, ExternalLink, Loader2, ArrowRight, ShieldCheck } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { CheckoutModal } from "./CheckoutModal";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CartDrawer = ({ open, onOpenChange }: CartDrawerProps) => {
  const { items, isLoading, isSyncing, updateQuantity, removeItem, getCheckoutUrl, syncCart } = useCartStore();
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (parseFloat(item.price.amount) * item.quantity), 0);
  const currencyCode = items[0]?.price.currencyCode || "INR";

  useEffect(() => {
    if (open) syncCart();
  }, [open, syncCart]);

  const handleOpenInAppCheckout = () => {
    onOpenChange(false);
    setCheckoutModalOpen(true);
  };

  const handleShopifyCheckout = () => {
    const checkoutUrl = getCheckoutUrl();
    if (checkoutUrl) {
      window.open(checkoutUrl, '_blank');
      onOpenChange(false);
    }
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full sm:max-w-lg flex flex-col h-full">
          <SheetHeader className="flex-shrink-0">
            <SheetTitle className="font-display flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-accent" /> Shopping Bag
            </SheetTitle>
            <SheetDescription>
              {totalItems === 0 ? "Your bag is empty" : `${totalItems} item${totalItems !== 1 ? 's' : ''} in your bag`}
            </SheetDescription>
          </SheetHeader>
          <div className="flex flex-col flex-1 pt-6 min-h-0">
            {items.length === 0 ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center space-y-3">
                  <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto stroke-1" />
                  <p className="text-muted-foreground text-sm">Your shopping bag is currently empty</p>
                  <Button variant="outline" size="sm" onClick={() => onOpenChange(false)} className="rounded-full">
                    Discover Collection
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto pr-2 min-h-0 space-y-3">
                  {items.map((item) => (
                    <div key={item.variantId} className="flex gap-4 p-3 rounded-xl bg-secondary/40 border">
                      <div className="w-16 h-20 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                        {item.product.node.images?.edges?.[0]?.node && (
                          <img src={item.product.node.images.edges[0].node.url} alt={item.product.node.title} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h4 className="font-medium text-sm truncate">{item.product.node.title}</h4>
                          <p className="text-xs text-muted-foreground mt-0.5">{item.selectedOptions.map(o => o.value).join(' · ')}</p>
                          <p className="font-semibold text-xs text-accent mt-1">{item.price.currencyCode} {parseFloat(item.price.amount).toFixed(2)}</p>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-1.5 border rounded-lg p-0.5 bg-background">
                            <Button variant="ghost" size="icon" className="h-6 w-6 rounded" onClick={() => updateQuantity(item.variantId, item.quantity - 1)}>
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-6 text-center text-xs tabular-nums font-semibold">{item.quantity}</span>
                            <Button variant="ghost" size="icon" className="h-6 w-6 rounded" onClick={() => updateQuantity(item.variantId, item.quantity + 1)}>
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.variantId)}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex-shrink-0 space-y-3 pt-4 border-t">
                  <div className="space-y-1.5 text-xs text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="tabular-nums font-medium">{currencyCode} {totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>{totalPrice > 1999 ? "FREE" : `${currencyCode} 99.00`}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold text-foreground pt-1 border-t">
                      <span>Total</span>
                      <span className="text-base font-bold text-accent tabular-nums">{currencyCode} {(totalPrice + (totalPrice > 1999 ? 0 : 99)).toFixed(2)}</span>
                    </div>
                  </div>

                  <Button onClick={handleOpenInAppCheckout} variant="hero" className="w-full py-6 rounded-xl font-semibold shadow-md" size="lg" disabled={items.length === 0 || isLoading || isSyncing}>
                    {isLoading || isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Proceed to Checkout <ArrowRight className="w-4 h-4 ml-1" /></>}
                  </Button>

                  <Button onClick={handleShopifyCheckout} variant="outline" className="w-full text-xs py-4 rounded-xl border-dashed">
                    <ExternalLink className="w-3.5 h-3.5 mr-1.5 text-accent" /> Checkout via Shopify Storefront
                  </Button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground pt-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>256-Bit SSL Encrypted • Instant UPI & Card Payments</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>

      <CheckoutModal open={checkoutModalOpen} onOpenChange={setCheckoutModalOpen} />
    </>
  );
};
