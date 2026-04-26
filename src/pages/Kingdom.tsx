import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Loader2, Ticket, Sparkles, Clock, MapPin, Phone, CalendarCheck } from "lucide-react";
import { toast } from "sonner";
import { useKingdomAttractions, type DbKingdomAttraction } from "@/hooks/usePublicData";
import { supabase } from "@/integrations/supabase/client";
import { projectInfo } from "@/data/mockData";
import InvestmentSection from "@/components/kingdom/InvestmentSection";
import ticketsImg from "@/assets/kingdom-tickets.jpg";
import ridesImg from "@/assets/kingdom-rides.jpg";
import attractionsImg from "@/assets/kingdom-attractions.jpg";

const TabHeader = ({ image, title, desc }: { image: string; title: string; desc: string }) => (
  <div className="relative h-48 md:h-56 rounded-2xl overflow-hidden mb-8 shadow-elegant">
    <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
    <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/50 to-transparent" />
    <div className="relative z-10 h-full flex flex-col justify-center px-8 max-w-xl text-primary-foreground">
      <span className="gold-chip mb-2 w-fit">AI Showcase</span>
      <h3 className="text-2xl md:text-3xl font-bold font-serif mb-1">{title}</h3>
      <p className="text-sm text-primary-foreground/80">{desc}</p>
    </div>
  </div>
);

const Kingdom = () => {
  const { attractions, loading } = useKingdomAttractions();
  const [bookingItem, setBookingItem] = useState<DbKingdomAttraction | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", visit_date: "", guests: "1", notes: "" });

  const tickets = attractions.filter((a) => a.type === "ticket");
  const rides = attractions.filter((a) => a.type === "ride");
  const others = attractions.filter((a) => a.type === "attraction");

  const submitBooking = async () => {
    if (!bookingItem) return;
    if (!form.name || !form.phone) {
      toast.error("Please enter your name and phone");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("bookings").insert({
      type: "kingdom",
      item_id: bookingItem.id,
      item_name: bookingItem.name,
      guest_name: form.name,
      phone: form.phone,
      email: form.email || null,
      check_in: form.visit_date || null,
      guests: Number(form.guests) || 1,
      total_price: bookingItem.price * (Number(form.guests) || 1),
      status: "pending",
    });
    setSubmitting(false);
    if (error) {
      toast.error("Booking failed: " + error.message);
      return;
    }
    toast.success("Ticket booked! We'll confirm shortly.");
    setBookingItem(null);
    setForm({ name: "", phone: "", email: "", visit_date: "", guests: "1", notes: "" });
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-[28rem] flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=1920&q=80" alt="Captain Kingdom Amusement Park" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center text-primary-foreground px-4 max-w-3xl">
          <Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-4">🎡 Amusement Park</Badge>
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-3">Captain Kingdom</h1>
          <p className="text-lg md:text-xl text-primary-foreground/80">A Park as Magnificent as Foy's Lake — Thrills, Rides & Family Fun</p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-10 px-4 bg-muted/40">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Sparkles, label: "20+ Attractions", desc: "Rides for every age" },
            { icon: Ticket, label: "Affordable Tickets", desc: "Family packs available" },
            { icon: Clock, label: "Open Daily", desc: "10 AM – 8 PM" },
            { icon: MapPin, label: "Easy Access", desc: "Free parking on-site" },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-3 p-2">
              <f.icon className="h-6 w-6 text-secondary shrink-0" />
              <div>
                <p className="font-semibold text-sm">{f.label}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold font-serif mb-3">Plan Your Visit</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Browse our ticket packages, rides, and attractions — book your day pass online and skip the queue.</p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
          ) : (
            <Tabs defaultValue="tickets" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
                <TabsTrigger value="tickets">🎟️ Tickets</TabsTrigger>
                <TabsTrigger value="rides">🎢 Rides</TabsTrigger>
                <TabsTrigger value="attractions">🎪 Attractions</TabsTrigger>
              </TabsList>

              <TabsContent value="tickets">
                <TabHeader image={ticketsImg} title="Premium Tickets & VIP Passes" desc="Exclusive day passes, family bundles and VIP access — book online and skip the queue." />
                {tickets.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No ticket packages available right now.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tickets.map((t) => (
                      <Card key={t.id} className="overflow-hidden hover:shadow-xl transition-all border-secondary/20">
                        {t.image && <img src={t.image} alt={t.name} className="w-full h-44 object-cover" loading="lazy" />}
                        <CardContent className="p-6">
                          <Badge className="bg-secondary/20 text-secondary mb-2">Ticket</Badge>
                          <h3 className="font-semibold text-lg mb-1">{t.name}</h3>
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{t.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-secondary font-bold text-2xl">৳{t.price.toLocaleString()}</span>
                            <Button onClick={() => setBookingItem(t)} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                              <CalendarCheck className="h-4 w-4 mr-2" /> Book
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="rides">
                <TabHeader image={ridesImg} title="Thrilling Rides & Roller Coasters" desc="From sky-high ferris wheels to adrenaline-pumping coasters — experience the thrill at Captain Kingdom." />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rides.map((r) => (
                    <Card key={r.id} className="overflow-hidden hover:shadow-lg transition-all">
                      {r.image && <img src={r.image} alt={r.name} className="w-full h-44 object-cover" loading="lazy" />}
                      <CardContent className="p-5">
                        <Badge variant="outline" className="mb-2">Ride</Badge>
                        <h3 className="font-semibold text-lg mb-1">{r.name}</h3>
                        <p className="text-sm text-muted-foreground">{r.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="attractions">
                <TabHeader image={attractionsImg} title="Magical Attractions & Live Shows" desc="Fountains, fairy-tale castles, illuminated nights and unforgettable family attractions." />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {others.map((a) => (
                    <Card key={a.id} className="overflow-hidden hover:shadow-lg transition-all">
                      {a.image && <img src={a.image} alt={a.name} className="w-full h-44 object-cover" loading="lazy" />}
                      <CardContent className="p-5">
                        <Badge variant="outline" className="mb-2">Attraction</Badge>
                        <h3 className="font-semibold text-lg mb-1">{a.name}</h3>
                        <p className="text-sm text-muted-foreground">{a.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </section>

      {/* Investment Section */}
      <InvestmentSection />

      {/* Contact CTA */}
      <section className="py-12 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold font-serif mb-3">Group Bookings & Inquiries</h2>
          <p className="text-primary-foreground/70 mb-4">Planning a school trip or corporate event? Call us for special rates.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {projectInfo.contactNumbers.map((num) => (
              <a key={num} href={`tel:${num.replace(/\s/g, "")}`} className="flex items-center gap-2 text-secondary font-semibold hover:underline">
                <Phone className="h-4 w-4" /> {num}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Booking dialog */}
      <Dialog open={!!bookingItem} onOpenChange={(o) => !o && setBookingItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Book — {bookingItem?.name}</DialogTitle>
            <DialogDescription>
              ৳{bookingItem?.price.toLocaleString()} per ticket. We'll confirm by phone.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div><Label>Full Name *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Phone *</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Visit Date</Label><Input type="date" value={form.visit_date} onChange={(e) => setForm({ ...form, visit_date: e.target.value })} /></div>
              <div><Label>Number of Tickets</Label><Input type="number" min="1" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} /></div>
            </div>
            <div><Label>Notes</Label><Textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
            <div className="text-sm font-semibold text-secondary">
              Total: ৳{((bookingItem?.price || 0) * (Number(form.guests) || 1)).toLocaleString()}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBookingItem(null)}>Cancel</Button>
            <Button onClick={submitBooking} disabled={submitting} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm Booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Kingdom;
