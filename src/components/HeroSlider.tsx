import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroSlide {
  image: string;
  subtitle: string;
  title: string;
  highlight: string;
  description: string;
  cta: { label: string; to: string };
  ctaSecondary?: { label: string; to: string };
}

const slides: HeroSlide[] = [
  // Real Estate slides
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
    subtitle: "Captain Real Estate Ltd.",
    title: "Your Dream Home",
    highlight: "Awaits in Chattogram",
    description: "12-storied luxury residential building — 36 premium apartments at South Khulshi with world-class amenities.",
    cta: { label: "View Property", to: "/property" },
    ctaSecondary: { label: "Contact Us", to: "/property" },
  },
  {
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
    subtitle: "Premium Apartments",
    title: "1,600 sft Luxury Living",
    highlight: "Starting ৳27 Lakh",
    description: "3 bedrooms, 3 bathrooms, 3 balconies, dedicated parking — designed for modern families.",
    cta: { label: "Explore Units", to: "/property" },
  },
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
    subtitle: "Inspired Living",
    title: "Intelligent Design",
    highlight: "& Smart Investment",
    description: "Prime location near universities, hospitals, and recreational areas. Your compass in real estate.",
    cta: { label: "See Location", to: "/property" },
  },
  // Resort slides
  {
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80",
    subtitle: "Nature & Relaxation",
    title: "Resort & Nature",
    highlight: "Escape Awaits",
    description: "Swimming, BBQ, bonfire nights, and luxury cottage stays — reconnect with nature.",
    cta: { label: "View Packages", to: "/resort" },
    ctaSecondary: { label: "Book Now", to: "/resort" },
  },
  {
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=80",
    subtitle: "Corporate & Family",
    title: "Unforgettable",
    highlight: "Retreat Experiences",
    description: "Day packages, overnight stays, and corporate retreats — tailored for every occasion.",
    cta: { label: "Explore Resort", to: "/resort" },
  },
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80",
    subtitle: "Serenity & Peace",
    title: "Where Nature Meets",
    highlight: "Luxury Comfort",
    description: "Lush greenery, pristine pools, and starlit bonfires — your perfect getaway destination.",
    cta: { label: "Discover More", to: "/resort" },
  },
  // Agro slides
  {
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1920&q=80",
    subtitle: "Captain Agro Farm",
    title: "Premium Livestock",
    highlight: "Farm Fresh Quality",
    description: "Healthy, vaccinated cows and goats — raised with organic feed on our own farm.",
    cta: { label: "Shop Now", to: "/agro" },
    ctaSecondary: { label: "View Cart", to: "/agro/cart" },
  },
  {
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=1920&q=80",
    subtitle: "Qurbani Special",
    title: "Finest Cattle",
    highlight: "Delivered to Your Door",
    description: "Sahiwal, Deshi, Friesian breeds — order online with bKash, Nagad, or Cash on Delivery.",
    cta: { label: "Browse Cattle", to: "/agro" },
  },
  {
    image: "https://images.unsplash.com/photo-1524024973431-2ad916746264?w=1920&q=80",
    subtitle: "Goat Collection",
    title: "Black Bengal &",
    highlight: "Premium Breeds",
    description: "Boer, Jamunapari, and Black Bengal goats — quality guaranteed with home delivery.",
    cta: { label: "Shop Goats", to: "/agro" },
  },
];

const SLIDE_DURATION = 6000;

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  const goTo = useCallback((index: number) => {
    setIsAnimating(false);
    setTimeout(() => {
      setCurrent(index);
      setIsAnimating(true);
    }, 50);
  }, []);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background images - all preloaded, only current visible */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            i === current ? "opacity-100" : "opacity-0"
          )}
        >
          <img
            src={s.image}
            alt=""
            className={cn(
              "w-full h-full object-cover",
              i === current && "animate-zoom-slow"
            )}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/80" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-4 max-w-4xl mx-auto">
          {isAnimating && (
            <>
              <p
                className="text-secondary uppercase tracking-[0.3em] text-sm mb-4 font-medium animate-fade-in-down"
                style={{ animationDelay: "0.1s", opacity: 0 }}
              >
                {slide.subtitle}
              </p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-2 font-serif leading-tight">
                <span
                  className="block animate-fade-in-left"
                  style={{ animationDelay: "0.3s", opacity: 0 }}
                >
                  {slide.title}
                </span>
                <span
                  className="block text-secondary animate-fade-in-right"
                  style={{ animationDelay: "0.5s", opacity: 0 }}
                >
                  {slide.highlight}
                </span>
              </h1>
              <p
                className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto animate-fade-in-up"
                style={{ animationDelay: "0.7s", opacity: 0 }}
              >
                {slide.description}
              </p>
              <div
                className="flex flex-wrap gap-4 justify-center animate-scale-in"
                style={{ animationDelay: "0.9s", opacity: 0 }}
              >
                <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8">
                  <Link to={slide.cta.to}>{slide.cta.label}</Link>
                </Button>
                {slide.ctaSecondary && (
                  <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8">
                    <Link to={slide.ctaSecondary.to}>{slide.ctaSecondary.label}</Link>
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-12 w-12 rounded-full bg-primary/40 backdrop-blur-sm border border-primary-foreground/10 flex items-center justify-center text-primary-foreground/80 hover:bg-primary/60 hover:text-primary-foreground transition-all"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-12 w-12 rounded-full bg-primary/40 backdrop-blur-sm border border-primary-foreground/10 flex items-center justify-center text-primary-foreground/80 hover:bg-primary/60 hover:text-primary-foreground transition-all"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide indicators with progress */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300 overflow-hidden",
              i === current ? "w-10 bg-primary-foreground/30" : "w-3 bg-primary-foreground/20 hover:bg-primary-foreground/40"
            )}
          >
            {i === current && (
              <div
                className="h-full bg-secondary rounded-full animate-slide-progress"
                style={{ animationDuration: `${SLIDE_DURATION}ms` }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Section labels */}
      <div className="absolute bottom-8 right-6 z-20 hidden md:flex gap-3">
        {["Property", "Resort", "Agro"].map((label, gi) => (
          <button
            key={label}
            onClick={() => goTo(gi * 3)}
            className={cn(
              "text-xs font-medium px-3 py-1 rounded-full border transition-all",
              Math.floor(current / 3) === gi
                ? "bg-secondary text-secondary-foreground border-secondary"
                : "text-primary-foreground/60 border-primary-foreground/20 hover:text-primary-foreground hover:border-primary-foreground/40"
            )}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
