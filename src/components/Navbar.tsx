import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, Menu, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { WishlistDrawer } from "./WishlistDrawer";

interface NavbarProps {
  onCartOpen: () => void;
}

export const Navbar = ({ onCartOpen }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [navSearch, setNavSearch] = useState("");
  const navigate = useNavigate();

  const totalCartItems = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const wishlistCount = useWishlistStore((s) => s.wishlist.length);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/?search=${encodeURIComponent(navSearch.trim())}#products`);
      setShowSearch(false);
      setNavSearch("");
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/95 backdrop-blur-md shadow-sm border-b" : "bg-background/80 backdrop-blur-sm border-b border-border/40"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="font-display text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <span className="bg-accent text-accent-foreground px-2 py-0.5 rounded-lg text-xs font-sans font-black">N</span>
              nomadE-COM
            </Link>

            <div className="hidden xl:flex items-center gap-6">
              <Link to="/?category=all#products" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
                All
              </Link>
              <Link to="/?category=men#products" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
                Men
              </Link>
              <Link to="/?category=women#products" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
                Women
              </Link>
              <Link to="/?category=footwear#products" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
                Footwear
              </Link>
              <Link to="/?category=accessories#products" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
                Accessories
              </Link>
              <Link to="/?category=outerwear#products" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
                Outerwear
              </Link>
              <Link to="/?category=activewear#products" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
                Activewear
              </Link>
              <Link to="/?category=ethnic#products" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
                Ethnic
              </Link>
            </div>

            <div className="flex items-center gap-1.5">
              {showSearch ? (
                <form onSubmit={handleNavSearchSubmit} className="relative flex items-center animate-fade-in">
                  <Input
                    type="text"
                    placeholder="Search 28+ items..."
                    value={navSearch}
                    onChange={(e) => setNavSearch(e.target.value)}
                    className="h-9 w-40 sm:w-56 text-xs rounded-full pl-3 pr-8"
                    autoFocus
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 h-8 w-8 text-muted-foreground"
                    onClick={() => setShowSearch(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </form>
              ) : (
                <Button variant="ghost" size="icon" onClick={() => setShowSearch(true)} title="Search products">
                  <Search className="h-5 w-5" />
                </Button>
              )}

              {/* Wishlist Trigger */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative" 
                onClick={() => setWishlistOpen(true)} 
                title="View Wishlist"
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-[10px] bg-rose-500 text-white border-2 border-background font-bold">
                    {wishlistCount}
                  </Badge>
                )}
              </Button>

              {/* Shopping Cart Trigger */}
              <Button variant="ghost" size="icon" className="relative" onClick={onCartOpen} title="Shopping Cart">
                <ShoppingCart className="h-5 w-5" />
                {totalCartItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-[10px] bg-accent text-accent-foreground border-2 border-background font-bold">
                    {totalCartItems}
                  </Badge>
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="xl:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {mobileOpen && (
            <div className="xl:hidden pb-4 pt-2 border-t mt-2 animate-fade-in-up">
              <div className="grid grid-cols-2 gap-2">
                <Link to="/?category=all#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors">
                  All
                </Link>
                <Link to="/?category=men#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                  Men
                </Link>
                <Link to="/?category=women#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                  Women
                </Link>
                <Link to="/?category=footwear#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                  Footwear
                </Link>
                <Link to="/?category=accessories#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                  Accessories
                </Link>
                <Link to="/?category=outerwear#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                  Outerwear
                </Link>
                <Link to="/?category=activewear#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                  Activewear
                </Link>
                <Link to="/?category=ethnic#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-xs font-semibold uppercase text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                  Ethnic
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      <WishlistDrawer open={wishlistOpen} onOpenChange={setWishlistOpen} />
    </>
  );
};
