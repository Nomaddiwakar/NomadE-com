import { Link } from "react-router-dom";
import { ShieldCheck, Truck, RotateCcw, CreditCard, Lock } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t bg-secondary/20 pt-12 pb-8">
      <div className="container mx-auto px-4">
        {/* Value Props Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-12 border-b">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider">Free Shipping</h4>
              <p className="text-xs text-muted-foreground">On all orders over ₹1,999</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider">7-Day Returns</h4>
              <p className="text-xs text-muted-foreground">Hassle-free exchange policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider">100% Secure Checkout</h4>
              <p className="text-xs text-muted-foreground">UPI, Cards & Shopify Storefront</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-10">
          <div>
            <h3 className="font-display text-lg font-bold mb-3 flex items-center gap-1.5">
              <span className="bg-accent text-accent-foreground px-1.5 py-0.5 rounded text-xs font-sans font-black">N</span>
              nomadE-COM
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Modern apparel, handcrafted footwear, and essential luxury accessories tailored for individual style.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-3 text-foreground">Categories</h4>
            <div className="flex flex-col gap-2">
              <Link to="/?category=men#products" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Men's Fashion</Link>
              <Link to="/?category=women#products" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Women's Fashion</Link>
              <Link to="/?category=footwear#products" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Footwear</Link>
              <Link to="/?category=accessories#products" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Accessories</Link>
              <Link to="/?category=outerwear#products" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Outerwear</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-3 text-foreground">Integrations</h4>
            <div className="flex flex-col gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Lock className="h-3 w-3 text-accent" /> Shopify Storefront API v2025-07</span>
              <span>256-bit SSL Payment Gateway</span>
              <span>Instant UPI & Net Banking</span>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-3 text-foreground">Newsletter</h4>
            <p className="text-xs text-muted-foreground mb-3">Subscribe for exclusive offers & new arrivals.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-background border rounded-xl px-3 py-2 text-xs flex-1 focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button className="bg-foreground text-background text-xs font-bold px-4 py-2 rounded-xl hover:opacity-90">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2026 NomadE-com. All rights reserved.</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground font-semibold">
            <span className="bg-secondary px-2 py-1 rounded">UPI</span>
            <span className="bg-secondary px-2 py-1 rounded">VISA</span>
            <span className="bg-secondary px-2 py-1 rounded">Mastercard</span>
            <span className="bg-secondary px-2 py-1 rounded">RuPay</span>
            <span className="bg-secondary px-2 py-1 rounded">Shopify</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
