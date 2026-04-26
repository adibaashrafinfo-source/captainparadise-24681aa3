import { Link, useNavigate } from "react-router-dom";
import { projectInfo } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { toast } from "sonner";
import { ShoppingCart, Phone, CheckCircle, Truck, Shield, Heart, Award, Loader2, CalendarCheck, Zap, Lock } from "lucide-react";
import { useAgroProducts, type DbAgroProduct } from "@/hooks/usePublicData";
import { supabase } from "@/integrations/supabase/client";
import QurbaniBookingSection from "@/components/agro/QurbaniBookingSection";

const QURBANI_LABELS: Record<string, string> = {
  cow: "🐄 Cow",
  goat: "🐐 Goat",
  buffalo: "🐃 Buffalo (Mohish)",
  duck: "🦆 Duck",
};

const AgroProducts = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { products: agroProducts, loading } = useAgroProducts();

  const qurbani = agroProducts.filter((p) => p.subcategory === "qurbani");
  const poultry = agroProducts.filter((p) => p.subcategory === "poultry");
  const fruits = agroProducts.filter((p) => p.subcategory === "fruit");
  const vegetables = agroProducts.filter((p) => p.subcategory === "vegetable");
  const organic = agroProducts.filter((p) => p.subcategory === "organic");

  const [bookingProduct, setBookingProduct] = useState<DbAgroProduct | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", confirmCode: "" });

  const openBooking = (p: DbAgroProduct) => {
    setForm({ name: "", phone: "", address: "", confirmCode: p.unique_code || "" });
    setBookingProduct(p);
  };

  const handleAddToCart = (p: DbAgroProduct) => {
    addToCart({
      id: p.id,
      name: p.name,
      category: p.category as any,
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

  const submitBooking = async () => {
    if (!bookingProduct) return;
    const name = form.name.trim();
    const phone = form.phone.trim();
    if (!name || !phone) { toast.error("Please enter name and phone"); return; }
    if (name.length > 100) { toast.error("Name is too long"); return; }
    if (!/^[0-9+\-\s()]{6,20}$/.test(phone)) { toast.error("Please enter a valid phone number"); return; }
    if (form.address.length > 500) { toast.error("Address/notes too long"); return; }
    const expectedCode = (bookingProduct.unique_code || "").trim().toUpperCase();
    const enteredCode = form.confirmCode.trim().toUpperCase();
    if (expectedCode && enteredCode !== expectedCode) {
      toast.error(`Unique code mismatch. Expected ${bookingProduct.unique_code}`);
      return;
    }
    setSubmitting(true);
    const { error: bookErr } = await supabase.from("bookings").insert({
      type: "agro",
      item_id: bookingProduct.id,
      item_name: `${bookingProduct.name} (${bookingProduct.unique_code || "—"})`,
      guest_name: form.name,
      phone: form.phone,
      email: form.address,
      total_price: bookingProduct.price,
      status: "pending",
      unique_code: bookingProduct.unique_code,
    });
    if (bookErr) {
      setSubmitting(false);
      toast.error("Booking failed: " + bookErr.message);
      return;
    }
    // Mark animal as reserved
    await supabase.from("agro_products").update({ status: "reserved" }).eq("id", bookingProduct.id);
    setSubmitting(false);
    toast.success(`Booked! Code ${bookingProduct.unique_code} reserved for you.`);
    setBookingProduct(null);
    setForm({ name: "", phone: "", address: "", confirmCode: "" });
    // Reload to update statuses
    setTimeout(() => window.location.reload(), 1200);
  };

  const renderQurbaniCard = (p: DbAgroProduct) => {
    const isReserved = p.status === "reserved" || p.status === "sold";
    return (
      <Card key={p.id} className="overflow-hidden hover:shadow-xl transition-all group flex flex-col">
        <div className="overflow-hidden relative">
          {p.image && <img src={p.image} alt={p.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />}
          <span className="absolute top-3 left-3 text-xs font-bold bg-secondary text-secondary-foreground px-3 py-1 rounded-full uppercase">{p.category}</span>
          {p.unique_code && (
            <span className="absolute top-3 right-3 text-xs font-bold bg-primary text-primary-foreground px-3 py-1 rounded-full font-mono shadow-lg">
              <Lock className="h-3 w-3 inline mr-1" />{p.unique_code}
            </span>
          )}
          {isReserved && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <Badge variant="destructive" className="text-base px-4 py-2 uppercase">{p.status === "sold" ? "Sold" : "Reserved"}</Badge>
            </div>
          )}
        </div>
        <CardContent className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-semibold mt-1 mb-1">{p.name}</h3>
          <p className="text-sm text-muted-foreground mb-1">{[p.breed, p.weight, p.age].filter(Boolean).join(" • ")}</p>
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
            <Button
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={() => openBooking(p)}
              disabled={isReserved}
            >
              <CalendarCheck className="h-4 w-4 mr-2" /> {isReserved ? "Unavailable" : `Book ${p.unique_code || "Now"}`}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderShopCard = (p: DbAgroProduct) => (
    <Card key={p.id} className="overflow-hidden hover:shadow-xl transition-all group flex flex-col">
      <div className="overflow-hidden relative">
        {p.image && <img src={p.image} alt={p.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />}
        <span className="absolute top-3 left-3 text-xs font-bold bg-secondary text-secondary-foreground px-3 py-1 rounded-full uppercase">{p.category}</span>
      </div>
      <CardContent className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-semibold mt-1 mb-1">{p.name}</h3>
        <p className="text-sm text-muted-foreground mb-1">{[p.breed, p.weight].filter(Boolean).join(" • ")}</p>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{p.description}</p>
        <div className="mt-auto pt-3 border-t">
          <div className="flex items-center justify-between mb-3">
            <span className="text-secondary font-bold text-xl">৳{p.price.toLocaleString()}</span>
            <Link to={`/agro/${p.id}`} className="text-xs text-muted-foreground hover:text-secondary underline">Details</Link>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" onClick={() => handleAddToCart(p)}>
              <ShoppingCart className="h-4 w-4 mr-1" /> Cart
            </Button>
            <Button size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => handleBuyNow(p)}>
              <Zap className="h-4 w-4 mr-1" /> Buy Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const QurbaniGroup = ({ items }: { items: DbAgroProduct[] }) => {
    if (items.length === 0) return null;
    const grouped = items.reduce<Record<string, DbAgroProduct[]>>((acc, p) => {
      (acc[p.category] = acc[p.category] || []).push(p);
      return acc;
    }, {});
    return (
      <div className="space-y-10">
        {Object.entries(grouped).map(([cat, list]) => (
          <div key={cat}>
            <h3 className="text-2xl font-bold font-serif mb-4">{QURBANI_LABELS[cat] || cat}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {list.map(renderQurbaniCard)}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-[26rem] flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1920&q=80" alt="Agro Farm" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 text-center text-primary-foreground px-4 max-w-3xl">
          <p className="text-secondary uppercase tracking-widest text-sm mb-3 font-medium">Captain Agro Farm</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-3">Premium Livestock & Organic Produce</h1>
          <p className="text-lg text-primary-foreground/80">Each Qurbani animal has a unique code — your booking locks that exact animal for you.</p>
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

      <QurbaniBookingSection />

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {loading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-3 md:grid-cols-6 mb-10 h-auto">
                <TabsTrigger value="all">✨ All</TabsTrigger>
                <TabsTrigger value="qurbani">🕌 Qurbani</TabsTrigger>
                <TabsTrigger value="poultry">🐔 Poultry</TabsTrigger>
                <TabsTrigger value="fruit">🍌 Fruits</TabsTrigger>
                <TabsTrigger value="vegetable">🥬 Vegetables</TabsTrigger>
                <TabsTrigger value="organic">🌿 Organic</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-12">
                {qurbani.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold font-serif mb-4">🕌 Qurbani Livestock</h2>
                    <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-3 mb-4 text-xs text-center">
                      <Lock className="h-3 w-3 inline mr-1 text-secondary" /> Each animal has a unique code — booking locks that specific animal for you.
                    </div>
                    <QurbaniGroup items={qurbani} />
                  </div>
                )}
                {poultry.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold font-serif mb-4">🐔 Poultry</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{poultry.map(renderShopCard)}</div>
                  </div>
                )}
                {fruits.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold font-serif mb-4">🍌 Fruits</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{fruits.map(renderShopCard)}</div>
                  </div>
                )}
                {vegetables.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold font-serif mb-4">🥬 Vegetables</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{vegetables.map(renderShopCard)}</div>
                  </div>
                )}
                {organic.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold font-serif mb-4">🌿 Organic</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{organic.map(renderShopCard)}</div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="qurbani">
                <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4 mb-6 text-sm text-center">
                  <Lock className="h-4 w-4 inline mr-1 text-secondary" />
                  Each animal has a unique code (e.g. <span className="font-mono">COW-001</span>). Booking locks that specific animal for you.
                </div>
                {qurbani.length === 0 ? <p className="text-center text-muted-foreground py-8">No livestock available right now.</p> : <QurbaniGroup items={qurbani} />}
              </TabsContent>

              <TabsContent value="poultry">
                {poultry.length === 0 ? <p className="text-center text-muted-foreground py-8">No poultry available right now.</p> : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{poultry.map(renderShopCard)}</div>
                )}
              </TabsContent>

              <TabsContent value="fruit">
                {fruits.length === 0 ? <p className="text-center text-muted-foreground py-8">No fruits available right now.</p> : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{fruits.map(renderShopCard)}</div>
                )}
              </TabsContent>

              <TabsContent value="vegetable">
                {vegetables.length === 0 ? <p className="text-center text-muted-foreground py-8">No vegetables available right now.</p> : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{vegetables.map(renderShopCard)}</div>
                )}
              </TabsContent>

              <TabsContent value="organic">
                {organic.length === 0 ? <p className="text-center text-muted-foreground py-8">No organic products available right now.</p> : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{organic.map(renderShopCard)}</div>
                )}
              </TabsContent>
            </Tabs>
          )}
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

      {/* Booking dialog with unique code lock */}
      <Dialog open={!!bookingProduct} onOpenChange={(o) => !o && setBookingProduct(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              Book {bookingProduct?.name}
              {bookingProduct?.unique_code && <Badge className="font-mono">{bookingProduct.unique_code}</Badge>}
            </DialogTitle>
            <DialogDescription>
              Price: ৳{bookingProduct?.price.toLocaleString()} — once confirmed this animal is reserved exclusively for you.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div><Label>Full Name *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Phone *</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label>Delivery Address / Notes</Label><Textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
            {bookingProduct?.unique_code && (
              <div>
                <Label className="flex items-center gap-1"><Lock className="h-3 w-3" /> Unique Code (locked)</Label>
                <Input
                  value={form.confirmCode}
                  readOnly
                  className="font-mono bg-muted cursor-not-allowed"
                />
                <p className="text-xs text-muted-foreground mt-1">This code locks the exact animal you're booking and cannot be changed.</p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBookingProduct(null)}>Cancel</Button>
            <Button onClick={submitBooking} disabled={submitting} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm Booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AgroProducts;
