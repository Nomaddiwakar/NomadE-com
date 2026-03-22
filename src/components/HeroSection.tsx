import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Fashion collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/30" />
      </div>

      <div className="relative container mx-auto px-4">
        <div className="max-w-xl">
          <p
            className="text-sm uppercase tracking-[0.25em] font-medium mb-4 opacity-0 animate-fade-in-up text-background/80"
            style={{ animationDelay: "200ms" }}
          >
            New Season Arrivals
          </p>
          <h1
            className="text-4xl md:text-6xl font-display font-semibold leading-[1.1] mb-6 opacity-0 animate-fade-in-up text-background"
            style={{ animationDelay: "350ms" }}
          >
            Curated Style for Every You
          </h1>
          <p
            className="text-lg mb-8 opacity-0 animate-fade-in-up max-w-md text-background/85"
            style={{ animationDelay: "500ms" }}
          >
            Discover our handpicked collection of timeless pieces designed for modern living.
          </p>
          <div
            className="flex gap-4 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "650ms" }}
          >
            <Button variant="hero" size="lg" asChild>
              <Link to="/?category=women">Shop Women</Link>
            </Button>
            <Button variant="outline" size="lg" className="bg-background/10 border-background/30 text-background hover:bg-background/20 backdrop-blur-sm" asChild>
              <Link to="/?category=men">Shop Men</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
