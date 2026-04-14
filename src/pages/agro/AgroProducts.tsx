import { Link } from "react-router-dom";
import { projectInfo } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { toast } from "sonner";
import { ShoppingCart, Phone, CheckCircle, Truck, Shield, Heart, Award, Loader2 } from "lucide-react";
import { useAgroProducts, type DbAgroProduct } from "@/hooks/usePublicData";

const AgroProducts = () => {
  const [filter, setFilter] = useState<"all" | "cow" | "goat">("all");
  const { addToCart } = useCart();
  const { products: agroProducts, loading } = useAgroProducts();
  const filtered = filter === "all" ? agroProducts : agroProducts.filter((p) => p.category === filter);

  const handleAddToCart = (p: DbAgroProduct) => {
    addToCart({
      id: p.id,
      name: p.name,
      category: p.category as "cow" | "goat",
      price: p.price,
      image: p.image || "",
      images: p.images || [],
      description: p.description || "",
      weight: p.weight || "",
      age: p.age || "",
      breed: p.breed || "",
      health: p.health || "",
    });
    toast.success("কার্টে যোগ হয়েছে!");
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-[26rem] flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1920&q=80" alt="Agro Farm" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 text-center text-primary-foreground px-4 max-w-3xl">
          <p className="text-secondary uppercase tracking-widest text-sm mb-3 font-medium">Captain Agro Farm</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-3">Premium Livestock</h1>
          <p className="text-lg text-primary-foreground/80">Farm-fresh, healthy cows and goats — order online, delivered to your door</p>
        </div>
      </section>

      <section className="py-6 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Shield, label: "100% Vaccinated", desc: "All animals regularly checked" },
              { icon: Heart, label: "Organic Feed", desc: "Natural grass & healthy diet" },
              { icon: Truck, label: "Home Delivery", desc: "Across Bangladesh" },
              { icon: Award, label: "Quality Guarantee", desc: "Healthy or money back" },
            ].map((f) => (
              <div key={f.label} className="flex items-center gap-3 p-2">
                <f.icon className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-semibold text-xs">{f.label}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold font-serif mb-4">Welcome to Captain Agro Farm</h2>
          <p className="text-muted-foreground leading-relaxed">
            Captain Agro Farm is your trusted source for premium, healthy livestock in Bangladesh. We raise our cattle and goats 
            with organic feed, regular veterinary care, and in spacious, clean environments.
          </p>
        </div>
      </section>

      <section className="pb-16 px-4">
        <div className="container mx-auto">
          <div className="flex justify-center gap-3 mb-8">
            {(["all", "cow", "goat"] as const).map((f) => (
              <Button key={f} variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)} className={filter === f ? "bg-secondary text-secondary-foreground" : ""}>
                {f === "all" ? "🐾 All Products" : f === "cow" ? "🐄 Cows" : "🐐 Goats"}
              </Button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((p) => (
                <Card key={p.id} className="overflow-hidden hover:shadow-xl transition-all group">
                  <div className="overflow-hidden relative">
                    {p.image && <img src={p.image} alt={p.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />}
                    <span className="absolute top-3 left-3 text-xs font-bold bg-secondary text-secondary-foreground px-3 py-1 rounded-full uppercase">{p.category}</span>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mt-1 mb-1">{p.name}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{p.breed} • {p.weight} • {p.age}</p>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
                      <CheckCircle className="h-3.5 w-3.5 text-secondary" /> {p.health}
                    </div>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{p.description}</p>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <span className="text-secondary font-bold text-xl">৳{p.price.toLocaleString()}</span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleAddToCart(p)}>
                          <ShoppingCart className="h-4 w-4 mr-1" /> কার্ট
                        </Button>
                        <Button asChild size="sm"><Link to={`/agro/${p.id}`}>Details</Link></Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">How to Order</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Browse", desc: "Browse our collection of healthy, vaccinated livestock" },
              { step: "02", title: "Add to Cart", desc: "Select your preferred animals and add to cart" },
              { step: "03", title: "Checkout", desc: "Fill delivery details, choose bKash, Nagad, or COD" },
              { step: "04", title: "Delivery", desc: "We deliver to your doorstep across Bangladesh" },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="h-14 w-14 rounded-full bg-secondary text-secondary-foreground font-bold text-lg flex items-center justify-center mx-auto mb-3">{s.step}</div>
                <h4 className="font-semibold mb-1">{s.title}</h4>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Why Buy From Our Farm?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🏥", name: "Fully Vaccinated", desc: "All animals are regularly vaccinated, dewormed, and health-certified" },
              { icon: "🌿", name: "Organic Feed", desc: "Natural grass, quality hay, and organic supplements" },
              { icon: "🚚", name: "Home Delivery", desc: "Safe delivery to your doorstep anywhere in Bangladesh" },
              { icon: "💯", name: "Quality Guarantee", desc: "100% healthy animals with full documentation" },
            ].map((f) => (
              <div key={f.name} className="text-center p-5 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow border">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h4 className="font-semibold text-sm mb-1">{f.name}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold font-serif mb-3">Need Help Choosing?</h2>
          <p className="text-primary-foreground/70 mb-4">সরাসরি আমাদের সাথে যোগাযোগ করুন</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {projectInfo.contactNumbers.map((num) => (
              <a key={num} href={`tel:${num.replace(/\s/g, "")}`} className="flex items-center gap-2 text-secondary font-semibold hover:underline">
                <Phone className="h-4 w-4" /> {num}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AgroProducts;
