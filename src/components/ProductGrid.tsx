import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ShopifyProduct, storefrontApiRequest, PRODUCTS_QUERY } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const categories = [
  { label: "All", value: "all" },
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
];

export const ProductGrid = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";
  const revealRef = useScrollReveal();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryFilter = activeCategory === "all" ? undefined : `tag:${activeCategory}`;
        const data = await storefrontApiRequest(PRODUCTS_QUERY, { first: 20, query: queryFilter });
        setProducts(data?.data?.products?.edges || []);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeCategory]);

  return (
    <section className="py-16 md:py-24" id="products">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">
            Our Collection
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Carefully selected pieces that blend comfort with style.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <Button
              key={cat.value}
              variant={activeCategory === cat.value ? "default" : "secondary"}
              size="sm"
              onClick={() => setSearchParams({ category: cat.value })}
              className="rounded-full px-6"
            >
              {cat.label}
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground mb-2">No products found</p>
            <p className="text-sm text-muted-foreground">
              Tell me what products you'd like to add — e.g. "Add a white t-shirt for ₹999"
            </p>
          </div>
        ) : (
          <div ref={revealRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <div key={product.node.id} className="scroll-reveal-item">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
