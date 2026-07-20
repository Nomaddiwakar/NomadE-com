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
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 pt-12">
        <div className="max-w-xl">
          <p
            className="text-xs uppercase tracking-[0.3em] font-semibold mb-3 opacity-0 animate-fade-in-up text-amber-300"
            style={{ animationDelay: "200ms" }}
          >
            New Season Arrivals 2026
          </p>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-[1.1] mb-5 opacity-0 animate-fade-in-up text-white"
            style={{ animationDelay: "350ms" }}
          >
            Curated Style for Every Living
          </h1>
          <p
            className="text-base sm:text-lg mb-8 opacity-0 animate-fade-in-up max-w-md text-white/80"
            style={{ animationDelay: "500ms" }}
          >
            Explore timeless fashion, footwear & luxury accessories with instant checkout & fast delivery.
          </p>
          <div
            className="flex flex-wrap gap-3 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "650ms" }}
          >
            <Button variant="hero" size="lg" className="rounded-xl px-8 shadow-xl" asChild>
              <Link to="/?category=women#products">Shop Women</Link>
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-md rounded-xl px-8" asChild>
              <Link to="/?category=men#products">Shop Men</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
