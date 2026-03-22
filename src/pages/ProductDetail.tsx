import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ShopifyProduct, storefrontApiRequest, PRODUCT_BY_HANDLE_QUERY } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2, ArrowLeft } from "lucide-react";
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
        setProduct(data?.data?.product || null);
      } catch (error) {
        console.error("Failed to fetch product:", error);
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
              <Link to="/"><ArrowLeft className="h-4 w-4" /> Back to Shop</Link>
            </Button>
          </div>
        </div>
        <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
      </div>
    );
  }

  const variant = product.variants.edges[selectedVariantIdx]?.node;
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
      <main className="flex-1 pt-20 pb-16">
        <div className="container mx-auto px-4">
          <Button variant="ghost" size="sm" className="mb-6" asChild>
            <Link to="/"><ArrowLeft className="h-4 w-4" /> Back</Link>
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Images */}
            <div className="space-y-3">
              <div className="aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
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
                <div className="flex gap-2 overflow-x-auto">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-16 h-20 rounded-md overflow-hidden flex-shrink-0 border-2 transition-colors ${
                        i === selectedImage ? "border-accent" : "border-transparent"
                      }`}
                    >
                      <img src={img.node.url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <h1 className="text-2xl md:text-3xl font-display font-semibold leading-tight mb-2">
                {product.title}
              </h1>
              <p className="text-xl font-semibold text-accent mb-6 tabular-nums">
                {variant?.price.currencyCode} {parseFloat(variant?.price.amount || "0").toFixed(2)}
              </p>

              {product.options.map((option, oi) => (
                <div key={option.name} className="mb-4">
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">
                    {option.name}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {option.values.map((value) => {
                      const isSelected = variant?.selectedOptions.some(
                        (so) => so.name === option.name && so.value === value
                      );
                      return (
                        <button
                          key={value}
                          className={`px-4 py-2 text-sm rounded-md border transition-colors ${
                            isSelected
                              ? "border-foreground bg-foreground text-background"
                              : "border-border hover:border-foreground/50"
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

              <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-lg">
                {product.description}
              </p>

              <Button
                variant="hero"
                size="lg"
                onClick={handleAddToCart}
                disabled={isLoading || !variant?.availableForSale}
                className="w-full md:w-auto"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </Button>
              {variant && !variant.availableForSale && (
                <p className="text-sm text-destructive mt-2">Out of stock</p>
              )}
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
