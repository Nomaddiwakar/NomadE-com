import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ShopifyProduct, storefrontApiRequest, PRODUCTS_QUERY } from "@/lib/shopify";
import { INVENTORY_PRODUCTS, ExtendedShopifyProduct } from "@/data/mockProducts";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const categories = [
  { label: "All Items", value: "all" },
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Footwear", value: "footwear" },
  { label: "Accessories", value: "accessories" },
  { label: "Outerwear", value: "outerwear" },
  { label: "Activewear", value: "activewear" },
  { label: "Ethnic", value: "ethnic" },
];

export const ProductGrid = () => {
  const [shopifyProducts, setShopifyProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  
  const activeCategory = searchParams.get("category") || "all";
  const revealRef = useScrollReveal();

  useEffect(() => {
    const fetchShopify = async () => {
      setLoading(true);
      try {
        const queryFilter = activeCategory === "all" ? undefined : `tag:${activeCategory}`;
        const data = await storefrontApiRequest(PRODUCTS_QUERY, { first: 20, query: queryFilter });
        setShopifyProducts(data?.data?.products?.edges || []);
      } catch (error) {
        console.warn("Using local inventory fallback:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchShopify();
  }, [activeCategory]);

  // Combine shopify products with local inventory without duplicates by handle
  const allProducts = useMemo(() => {
    const map = new Map<string, ShopifyProduct>();
    
    // Add shopify API products first
    shopifyProducts.forEach((p) => {
      map.set(p.node.handle, p);
    });

    // Merge in local inventory products if handle doesn't exist yet
    INVENTORY_PRODUCTS.forEach((inv) => {
      if (!map.has(inv.node.handle)) {
        map.set(inv.node.handle, inv);
      }
    });

    return Array.from(map.values()) as ExtendedShopifyProduct[];
  }, [shopifyProducts]);

  // Filter & Sort products
  const filteredProducts = useMemo(() => {
    let result = allProducts.filter((product) => {
      const node = product.node;
      
      // Category check
      if (activeCategory !== "all") {
        const cat = activeCategory.toLowerCase();
        const matchesCategory = 
          node.category?.toLowerCase() === cat ||
          node.tags?.some((t) => t.toLowerCase() === cat) ||
          node.title.toLowerCase().includes(cat) ||
          node.handle.toLowerCase().includes(cat);
          
        if (!matchesCategory) return false;
      }

      // Search term check
      if (searchTerm.trim() !== "") {
        const query = searchTerm.toLowerCase();
        const matchesQuery = 
          node.title.toLowerCase().includes(query) ||
          node.description.toLowerCase().includes(query) ||
          node.tags?.some((t) => t.toLowerCase().includes(query));
          
        if (!matchesQuery) return false;
      }

      return true;
    });

    // Apply Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => parseFloat(a.node.priceRange.minVariantPrice.amount) - parseFloat(b.node.priceRange.minVariantPrice.amount));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => parseFloat(b.node.priceRange.minVariantPrice.amount) - parseFloat(a.node.priceRange.minVariantPrice.amount));
    }

    return result;
  }, [allProducts, activeCategory, searchTerm, sortBy]);

  const handleCategoryChange = (val: string) => {
    const params: Record<string, string> = {};
    if (val !== "all") params.category = val;
    if (searchTerm) params.search = searchTerm;
    setSearchParams(params);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params: Record<string, string> = {};
    if (activeCategory !== "all") params.category = activeCategory;
    if (searchTerm) params.search = searchTerm;
    setSearchParams(params);
  };

  return (
    <section className="py-16 md:py-24" id="products">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-display font-semibold mb-3">
            Our Collection
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm">
            Discover 28+ curated fashion essentials, ethnic attire, performance footwear, and accessories.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="max-w-2xl mx-auto mb-8 flex flex-col sm:flex-row gap-3 items-center">
          <form onSubmit={handleSearchSubmit} className="relative flex-1 w-full">
            <Search className="absolute left-3.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search catalog by name, tag or style..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-5 rounded-full border-border focus-visible:ring-accent text-xs"
            />
            {searchTerm && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchTerm("");
                  const params: Record<string, string> = {};
                  if (activeCategory !== "all") params.category = activeCategory;
                  setSearchParams(params);
                }}
                className="absolute right-2 text-xs rounded-full px-3"
              >
                Clear
              </Button>
            )}
          </form>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground hidden sm:block" />
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="h-10 rounded-full border border-input bg-background px-4 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-accent w-full sm:w-auto"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <Button
              key={cat.value}
              variant={activeCategory === cat.value ? "default" : "secondary"}
              size="sm"
              onClick={() => handleCategoryChange(cat.value)}
              className="rounded-full px-5 text-xs font-medium"
            >
              {cat.label}
            </Button>
          ))}
        </div>

        {/* Result Counter */}
        <div className="flex justify-between items-center text-xs text-muted-foreground mb-6 border-b pb-3">
          <span>Showing <strong className="text-foreground">{filteredProducts.length}</strong> items</span>
          {activeCategory !== "all" && <span className="capitalize font-medium">Category: {activeCategory}</span>}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-secondary/30 rounded-2xl p-8 border">
            <SlidersHorizontal className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-lg font-medium mb-1">No products found</p>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your category filter or search query.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm("");
                setSearchParams({});
              }}
              className="rounded-full"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div ref={revealRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product) => (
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
