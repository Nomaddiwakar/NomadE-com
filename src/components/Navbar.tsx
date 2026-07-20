import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/stores/cartStore";

interface NavbarProps {
  onCartOpen: () => void;
}

export const Navbar = ({ onCartOpen }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [navSearch, setNavSearch] = useState("");
  const navigate = useNavigate();
  const totalItems = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));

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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-sm border-b" : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="font-display text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="bg-accent text-accent-foreground px-2 py-0.5 rounded-lg text-sm font-sans font-black">N</span>
            nomadE-COM
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            <Link to="/?category=all#products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              All Items
            </Link>
            <Link to="/?category=men#products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Men
            </Link>
            <Link to="/?category=women#products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Women
            </Link>
            <Link to="/?category=footwear#products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Footwear
            </Link>
            <Link to="/?category=accessories#products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Accessories
            </Link>
            <Link to="/?category=outerwear#products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Outerwear
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {showSearch ? (
              <form onSubmit={handleNavSearchSubmit} className="relative flex items-center animate-fade-in">
                <Input
                  type="text"
                  placeholder="Search..."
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

            <Button variant="ghost" size="icon" className="relative" onClick={onCartOpen} title="Shopping Cart">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-[10px] bg-accent text-accent-foreground border-2 border-background font-bold">
                  {totalItems}
                </Badge>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden pb-4 pt-2 border-t mt-2 animate-fade-in-up">
            <div className="grid grid-cols-2 gap-2">
              <Link to="/?category=all#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors">
                All Items
              </Link>
              <Link to="/?category=men#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                Men
              </Link>
              <Link to="/?category=women#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                Women
              </Link>
              <Link to="/?category=footwear#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                Footwear
              </Link>
              <Link to="/?category=accessories#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                Accessories
              </Link>
              <Link to="/?category=outerwear#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors">
                Outerwear
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
