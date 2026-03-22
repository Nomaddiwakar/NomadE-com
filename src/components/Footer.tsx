import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t bg-secondary/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-lg font-semibold mb-3">ChicCommerce</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              Curated fashion for the modern individual. Quality meets style in every piece.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-3 text-muted-foreground">Shop</h4>
            <div className="flex flex-col gap-2">
              <Link to="/?category=men" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Men</Link>
              <Link to="/?category=women" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Women</Link>
              <Link to="/?category=all" className="text-sm text-muted-foreground hover:text-foreground transition-colors">All Products</Link>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-3 text-muted-foreground">Support</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Shipping & Returns</span>
              <span className="text-sm text-muted-foreground">Contact Us</span>
              <span className="text-sm text-muted-foreground">FAQ</span>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t text-center">
          <p className="text-xs text-muted-foreground">© 2026 ChicCommerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
