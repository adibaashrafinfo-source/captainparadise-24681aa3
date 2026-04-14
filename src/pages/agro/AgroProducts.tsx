import { Link } from "react-router-dom";
import { agroProducts } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";

const AgroProducts = () => {
  const [filter, setFilter] = useState<"all" | "cow" | "goat">("all");
  const { addToCart } = useCart();
  const filtered = filter === "all" ? agroProducts : agroProducts.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold font-serif mb-3">Agro Farm Products</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Premium, healthy livestock raised with care on our farm.</p>
        </div>

        <div className="flex justify-center gap-3 mb-8">
          {(["all", "cow", "goat"] as const).map((f) => (
            <Button key={f} variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)} className={filter === f ? "bg-secondary text-secondary-foreground" : ""}>
              {f === "all" ? "All" : f === "cow" ? "🐄 Cows" : "🐐 Goats"}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((p) => (
            <Card key={p.id} className="overflow-hidden hover:shadow-xl transition-all group">
              <div className="overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <CardContent className="p-6">
                <span className="text-xs font-medium bg-secondary/20 text-secondary-foreground px-2 py-1 rounded-full uppercase">{p.category}</span>
                <h3 className="text-xl font-semibold mt-2 mb-1">{p.name}</h3>
                <p className="text-sm text-muted-foreground mb-1">{p.breed} • {p.weight} • {p.age}</p>
                <p className="text-sm text-muted-foreground mb-3">{p.health}</p>
                <div className="flex items-center justify-between">
                  <span className="text-secondary font-bold text-xl">৳{p.price.toLocaleString()}</span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => { addToCart(p); toast.success("Added to cart!"); }}>
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                    <Button asChild size="sm"><Link to={`/agro/${p.id}`}>Details</Link></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgroProducts;
