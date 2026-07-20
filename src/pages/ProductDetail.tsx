import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ShopifyProduct, storefrontApiRequest, PRODUCT_BY_HANDLE_QUERY } from "@/lib/shopify";
import { INVENTORY_PRODUCTS } from "@/data/mockProducts";
import { useCartStore } from "@/stores/cartStore";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2, ArrowLeft, Check, ShieldCheck, Truck } from "lucide-react";
import { toast } from "sonner";

const ProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<ShopifyProduct["node"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
        if (data?.data?.product) {
          setProduct(data.data.product);
        } else {
          // Fallback to local inventory dataset
          const localItem = INVENTORY_PRODUCTS.find((p) => p.node.handle === handle);
          setProduct(localItem ? localItem.node : null);
        }
      } catch (error) {
        console.warn("Using local inventory fallback for detail page:", error);
        const localItem = INVENTORY_PRODUCTS.find((p) => p.node.handle === handle);
        setProduct(localItem ? localItem.node : null);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [handle]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar onCartOpen={() => setCartOpen(true)} />
        <div className="flex-1 flex items-center justify-center pt-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
        <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar onCartOpen={() => setCartOpen(true)} />
        <div className="flex-1 flex items-center justify-center pt-16">
          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-4">Product not found</p>
            <Button variant="outline" asChild>
              <Link to="/"><ArrowLeft className="h-4 w-4 mr-2" /> Back to Shop</Link>
            </Button>
          </div>
        </div>
        <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
      </div>
    );
  }

  const variant = product.variants.edges[selectedVariantIdx]?.node || product.variants.edges[0]?.node;
  const images = product.images.edges;

  const handleAddToCart = async () => {
    if (!variant) return;
    await addItem({
      product: { node: product },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Added to cart", {
      description: product.title,
      position: "top-center",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Button variant="ghost" size="sm" className="mb-6 rounded-full" asChild>
            <Link to="/"><ArrowLeft className="h-4 w-4 mr-1" /> Back to Collection</Link>
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Images */}
            <div className="space-y-3">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-secondary border shadow-sm">
                {images[selectedImage]?.node ? (
                  <img
                    src={images[selectedImage].node.url}
                    alt={images[selectedImage].node.altText || product.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">No image</div>
                )}
              </div>
              {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-20 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                        i === selectedImage ? "border-accent ring-2 ring-accent/20" : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={img.node.url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="flex flex-col">
              <h1 className="text-3xl md:text-4xl font-display font-semibold leading-tight mb-3">
                {product.title}
              </h1>
              
              <div className="flex items-center gap-3 mb-6">
                <p className="text-2xl font-bold text-accent tabular-nums">
                  {variant?.price.currencyCode} {parseFloat(variant?.price.amount || "0").toFixed(2)}
                </p>
                <span className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-medium px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Check className="h-3 w-3" /> In Stock & Ready to Ship
                </span>
              </div>

              {product.options && product.options.length > 0 && product.options.map((option) => (
                <div key={option.name} className="mb-6">
                  <label className="text-sm font-medium text-muted-foreground mb-2.5 block">
                    Select {option.name}
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {option.values.map((value) => {
                      const isSelected = variant?.selectedOptions.some(
                        (so) => so.name === option.name && so.value === value
                      );
                      return (
                        <button
                          key={value}
                          className={`px-4 py-2 text-sm rounded-xl font-medium border transition-all ${
                            isSelected
                              ? "border-foreground bg-foreground text-background shadow-sm"
                              : "border-border hover:border-foreground/50 bg-background"
                          }`}
                          onClick={() => {
                            const idx = product.variants.edges.findIndex((v) =>
                              v.node.selectedOptions.some(
                                (so) => so.name === option.name && so.value === value
                              )
                            );
                            if (idx >= 0) setSelectedVariantIdx(idx);
                          }}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="space-y-4 pt-4 border-t mb-8">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <Truck className="h-4 w-4 text-accent" />
                  <span>Free shipping across India on orders over ₹1,999</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  <span>100% Authentic Quality Guaranteed • Easy 7-Day Returns</span>
                </div>
              </div>

              <Button
                variant="hero"
                size="lg"
                onClick={handleAddToCart}
                disabled={isLoading || !variant?.availableForSale}
                className="w-full md:w-auto py-6 text-base rounded-xl shadow-lg"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart • {variant?.price.currencyCode} {parseFloat(variant?.price.amount || "0").toFixed(2)}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </div>
  );
};

export default ProductDetail;
