import { Link } from "react-router-dom";
import { agroProducts } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";
import heroAgro from "@/assets/hero-agro.jpg";

const AgroProducts = () => {
  const [filter, setFilter] = useState<"all" | "cow" | "goat">("all");
  const { addToCart } = useCart();
  const filtered = filter === "all" ? agroProducts : agroProducts.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center">
        <img src={heroAgro} alt="Agro Farm" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-2">Agro Farm Products</h1>
          <p className="text-lg text-primary-foreground/80">Premium livestock raised with care</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center gap-3 mb-8">
          {(["all", "cow", "goat"] as const).map((f) => (
            <Button key={f} variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)} className={filter === f ? "bg-secondary text-secondary-foreground" : ""}>
              {f === "all" ? "All Products" : f === "cow" ? "🐄 Cows" : "🐐 Goats"}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((p) => (
            <Card key={p.id} className="overflow-hidden hover:shadow-xl transition-all group">
              <div className="overflow-hidden relative">
                <img src={p.image} alt={p.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                <span className="absolute top-3 left-3 text-xs font-bold bg-secondary text-secondary-foreground px-3 py-1 rounded-full uppercase">{p.category}</span>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mt-1 mb-1">{p.name}</h3>
                <p className="text-sm text-muted-foreground mb-1">{p.breed} • {p.weight} • {p.age}</p>
                <p className="text-sm text-muted-foreground mb-3">{p.health}</p>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{p.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-secondary font-bold text-xl">৳{p.price.toLocaleString()}</span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => { addToCart(p); toast.success("Added to cart!"); }}>
                      <ShoppingCart className="h-4 w-4 mr-1" /> Cart
                    </Button>
                    <Button asChild size="sm"><Link to={`/agro/${p.id}`}>Details</Link></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Buy From Us */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Why Buy From Our Farm?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🏥", name: "Fully Vaccinated", desc: "All animals are regularly vaccinated and dewormed" },
              { icon: "🌿", name: "Organic Feed", desc: "Natural grass and organic feed only" },
              { icon: "🚚", name: "Home Delivery", desc: "We deliver to your doorstep across Bangladesh" },
              { icon: "💯", name: "Quality Guarantee", desc: "100% healthy animals or money back" },
            ].map((f) => (
              <div key={f.name} className="text-center p-5 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow border">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h4 className="font-semibold text-sm mb-1">{f.name}</h4>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AgroProducts;
