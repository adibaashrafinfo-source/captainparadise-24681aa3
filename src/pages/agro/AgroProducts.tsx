import { Link, useNavigate } from "react-router-dom";
import { projectInfo } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { toast } from "sonner";
import { ShoppingCart, Phone, CheckCircle, Truck, Shield, Heart, Award, Loader2, CalendarCheck, Zap } from "lucide-react";
import { useAgroProducts, type DbAgroProduct } from "@/hooks/usePublicData";
import { supabase } from "@/integrations/supabase/client";

type FilterKey = "all" | "cow" | "goat" | "chicken" | "duck" | "organic";

const LIVESTOCK = ["cow", "goat"];

const AgroProducts = () => {
  const [filter, setFilter] = useState<FilterKey>("all");
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { products: agroProducts, loading } = useAgroProducts();
  const filtered = filter === "all" ? agroProducts : agroProducts.filter((p) => p.category === filter);

  // Booking dialog state for cow/goat
  const [bookingProduct, setBookingProduct] = useState<DbAgroProduct | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });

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
    toast.success("Added to cart!");
  };

  const handleBuyNow = (p: DbAgroProduct) => {
    handleAddToCart(p);
    navigate("/agro/cart");
  };

  const handleSubmitBooking = async () => {
    if (!bookingProduct) return;
    if (!form.name || !form.phone) {
      toast.error("Please enter name and phone number");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("bookings").insert({
      type: "agro",
      item_id: bookingProduct.id,
      item_name: bookingProduct.name,
      guest_name: form.name,
      phone: form.phone,
      email: form.address, // reusing email field for delivery address note
      total_price: bookingProduct.price,
      status: "pending",
    });
    setSubmitting(false);
    if (error) {
      toast.error("Booking failed, please try again");
      return;
    }
    toast.success("Booking confirmed! We'll contact you shortly.");
    setBookingProduct(null);
    setForm({ name: "", phone: "", address: "" });
  };

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: "🐾 All" },
    { key: "cow", label: "🐄 Cows" },
    { key: "goat", label: "🐐 Goats" },
    { key: "chicken", label: "🐔 Chicken" },
    { key: "duck", label: "🦆 Duck" },
    { key: "organic", label: "🌿 Organic" },
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-[26rem] flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1920&q=80" alt="Agro Farm" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 text-center text-primary-foreground px-4 max-w-3xl">
          <p className="text-secondary uppercase tracking-widest text-sm mb-3 font-medium">Captain Agro Farm</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-3">Premium Livestock & Organic Foods</h1>
          <p className="text-lg text-primary-foreground/80">Farm-fresh livestock, deshi chicken, duck, and 100% organic foods — delivered to your door</p>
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
            Captain Agro Farm is your trusted source for premium, healthy livestock and organic foods in Bangladesh.
            Cows and goats can be booked directly for delivery, while our deshi chicken, duck, and organic foods can be added to your cart for instant checkout.
          </p>
        </div>
      </section>

      <section className="pb-16 px-4">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {filters.map((f) => (
              <Button key={f.key} variant={filter === f.key ? "default" : "outline"} size="sm" onClick={() => setFilter(f.key)} className={filter === f.key ? "bg-secondary text-secondary-foreground" : ""}>
                {f.label}
              </Button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((p) => {
                const isLivestock = LIVESTOCK.includes(p.category);
                return (
                  <Card key={p.id} className="overflow-hidden hover:shadow-xl transition-all group flex flex-col">
                    <div className="overflow-hidden relative">
                      {p.image && <img src={p.image} alt={p.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />}
                      <span className="absolute top-3 left-3 text-xs font-bold bg-secondary text-secondary-foreground px-3 py-1 rounded-full uppercase">{p.category}</span>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-semibold mt-1 mb-1">{p.name}</h3>
                      <p className="text-sm text-muted-foreground mb-1">
                        {[p.breed, p.weight, p.age].filter(Boolean).join(" • ")}
                      </p>
                      {p.health && (
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
                          <CheckCircle className="h-3.5 w-3.5 text-secondary" /> {p.health}
                        </div>
                      )}
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{p.description}</p>
                      <div className="mt-auto pt-3 border-t">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-secondary font-bold text-xl">৳{p.price.toLocaleString()}</span>
                          <Link to={`/agro/${p.id}`} className="text-xs text-muted-foreground hover:text-secondary underline">Details</Link>
                        </div>
                        {isLivestock ? (
                          <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => setBookingProduct(p)}>
                            <CalendarCheck className="h-4 w-4 mr-2" /> Book Now
                          </Button>
                        ) : (
                          <div className="grid grid-cols-2 gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleAddToCart(p)}>
                              <ShoppingCart className="h-4 w-4 mr-1" /> Cart
                            </Button>
                            <Button size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => handleBuyNow(p)}>
                              <Zap className="h-4 w-4 mr-1" /> Buy Now
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">How to Order</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Browse", desc: "Browse livestock, poultry, and organic foods" },
              { step: "02", title: "Book or Cart", desc: "Book Now for cows/goats, Add to Cart for others" },
              { step: "03", title: "Checkout", desc: "Choose bKash, Nagad, or Cash on Delivery" },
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

      <section className="py-12 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold font-serif mb-3">Need Help Choosing?</h2>
          <p className="text-primary-foreground/70 mb-4">Get in touch with us directly</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {projectInfo.contactNumbers.map((num) => (
              <a key={num} href={`tel:${num.replace(/\s/g, "")}`} className="flex items-center gap-2 text-secondary font-semibold hover:underline">
                <Phone className="h-4 w-4" /> {num}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Booking dialog for cow/goat */}
      <Dialog open={!!bookingProduct} onOpenChange={(o) => !o && setBookingProduct(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Book {bookingProduct?.name}</DialogTitle>
            <DialogDescription>
              Enter your details — we'll contact you shortly to confirm. Price: ৳{bookingProduct?.price.toLocaleString()}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="b-name">Full Name *</Label>
              <Input id="b-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="b-phone">Phone *</Label>
              <Input id="b-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="b-addr">Delivery Address / Notes</Label>
              <Textarea id="b-addr" rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBookingProduct(null)}>Cancel</Button>
            <Button onClick={handleSubmitBooking} disabled={submitting} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm Booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AgroProducts;
