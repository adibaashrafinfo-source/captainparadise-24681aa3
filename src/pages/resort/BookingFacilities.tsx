import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2, Ticket, Home, BedDouble, Waves, Utensils, Trees, Baby } from "lucide-react";
import { toast } from "sonner";
import { useResortPackages, useKingdomAttractions } from "@/hooks/usePublicData";
import { supabase } from "@/integrations/supabase/client";

type BookingTarget = { type: string; id: string; name: string; price: number };

const features = [
  { icon: Home, label: "Cottage", desc: "Private wooden cottages with garden views" },
  { icon: Waves, label: "Swimming Pool", desc: "Refreshing pools for adults & kids" },
  { icon: Utensils, label: "Restaurant", desc: "Local & international cuisine" },
  { icon: Trees, label: "Water Ride", desc: "Splash zones and water slides" },
  { icon: Baby, label: "Kids Play Area", desc: "Safe play zones for children" },
  { icon: BedDouble, label: "Suites & Rooms", desc: "Comfortable overnight stays" },
];

const BookingFacilities = () => {
  const { packages, loading: pkgLoading } = useResortPackages();
  const { attractions, loading: attrLoading } = useKingdomAttractions();
  const tickets = attractions.filter((a) => a.type === "ticket");

  const [target, setTarget] = useState<BookingTarget | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", check_in: "", guests: "1", notes: "" });

  const submit = async () => {
    if (!target) return;
    if (!form.name || !form.phone) { toast.error("Please enter name and phone"); return; }
    setSubmitting(true);
    const { error } = await supabase.from("bookings").insert({
      type: target.type,
      item_id: target.id,
      item_name: target.name,
      guest_name: form.name,
      phone: form.phone,
      email: form.email || null,
      check_in: form.check_in || null,
      guests: Number(form.guests) || 1,
      total_price: target.price * (Number(form.guests) || 1),
      status: "pending",
    });
    setSubmitting(false);
    if (error) { toast.error("Booking failed: " + error.message); return; }
    toast.success("Booking submitted! We'll confirm shortly.");
    setTarget(null);
    setForm({ name: "", phone: "", email: "", check_in: "", guests: "1", notes: "" });
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-[24rem] flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80" alt="Resort" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <Badge className="bg-secondary/20 text-secondary mb-3">🌴 Resort & Booking</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-3">Booking Facilities</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">All-in-one booking — Park tickets, cottages, suites & rooms.</p>
        </div>
      </section>

      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold font-serif text-center mb-8">Resort Features</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {features.map((f) => (
              <Card key={f.label} className="text-center">
                <CardContent className="p-4">
                  <f.icon className="h-7 w-7 text-secondary mx-auto mb-2" />
                  <p className="font-semibold text-sm">{f.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="tickets" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
              <TabsTrigger value="tickets"><Ticket className="h-4 w-4 mr-1" /> Park Tickets</TabsTrigger>
              <TabsTrigger value="cottages"><Home className="h-4 w-4 mr-1" /> Cottages</TabsTrigger>
              <TabsTrigger value="suites"><BedDouble className="h-4 w-4 mr-1" /> Suites & Rooms</TabsTrigger>
            </TabsList>

            <TabsContent value="tickets">
              {attrLoading ? <Loader2 className="h-6 w-6 animate-spin mx-auto" /> : tickets.length === 0 ? (
                <p className="text-center text-muted-foreground">No tickets available. <Link to="/kingdom" className="text-secondary underline">Visit Kingdom</Link></p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tickets.map((t) => (
                    <Card key={t.id} className="overflow-hidden hover:shadow-lg">
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-lg mb-1">{t.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{t.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-secondary font-bold text-xl">৳{t.price.toLocaleString()}</span>
                          <Button onClick={() => setTarget({ type: "kingdom", id: t.id, name: t.name, price: t.price })} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">Book</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="cottages">
              {pkgLoading ? <Loader2 className="h-6 w-6 animate-spin mx-auto" /> : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {packages.filter((p) => p.type === "day").map((p) => (
                    <Card key={p.id} className="overflow-hidden hover:shadow-lg">
                      {p.image && <img src={p.image} alt={p.name} className="w-full h-44 object-cover" loading="lazy" />}
                      <CardContent className="p-5">
                        <h3 className="font-semibold text-lg mb-1">{p.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{p.duration}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-secondary font-bold text-lg">৳{p.price.toLocaleString()}</span>
                          <Button onClick={() => setTarget({ type: "resort", id: p.id, name: p.name, price: p.price })} className="bg-secondary text-secondary-foreground hover:bg-secondary/90" size="sm">Book</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="suites">
              {pkgLoading ? <Loader2 className="h-6 w-6 animate-spin mx-auto" /> : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {packages.filter((p) => p.type !== "day").map((p) => (
                    <Card key={p.id} className="overflow-hidden hover:shadow-lg">
                      {p.image && <img src={p.image} alt={p.name} className="w-full h-44 object-cover" loading="lazy" />}
                      <CardContent className="p-5">
                        <h3 className="font-semibold text-lg mb-1">{p.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{p.duration} • Up to {p.max_guests} guests</p>
                        <div className="flex items-center justify-between">
                          <span className="text-secondary font-bold text-lg">৳{p.price.toLocaleString()}</span>
                          <Button onClick={() => setTarget({ type: "resort", id: p.id, name: p.name, price: p.price })} className="bg-secondary text-secondary-foreground hover:bg-secondary/90" size="sm">Book</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Dialog open={!!target} onOpenChange={(o) => !o && setTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Book — {target?.name}</DialogTitle>
            <DialogDescription>৳{target?.price.toLocaleString()} per person/ticket</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div><Label>Full Name *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Phone *</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Date</Label><Input type="date" value={form.check_in} onChange={(e) => setForm({ ...form, check_in: e.target.value })} /></div>
              <div><Label>Guests</Label><Input type="number" min="1" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} /></div>
            </div>
            <div><Label>Notes</Label><Textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
            <p className="text-sm font-semibold text-secondary">Total: ৳{((target?.price || 0) * (Number(form.guests) || 1)).toLocaleString()}</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTarget(null)}>Cancel</Button>
            <Button onClick={submit} disabled={submitting} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BookingFacilities;
