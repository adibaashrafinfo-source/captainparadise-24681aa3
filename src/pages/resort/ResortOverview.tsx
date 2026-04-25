import { Link } from "react-router-dom";
import { projectInfo } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, Phone, CheckCircle, MapPin, Users, Calendar, Star, Loader2 } from "lucide-react";
import { useResortPackages } from "@/hooks/usePublicData";

const resortGallery = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800", // luxury cottage
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800", // infinity pool
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800", // pool resort
  "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800", // bonfire night
  "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=800", // forest trail
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800", // bbq dining
  "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800", // resort cottage
  "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800", // spa wellness
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800", // garden cottage
];

const resortFeatures = [
  { icon: "🏊", title: "Infinity Pool", desc: "Temperature-controlled Olympic-size pool with dedicated kids' area and poolside loungers" },
  { icon: "🏡", title: "Luxury Cottages", desc: "Air-conditioned cottages with private balcony, garden view, and premium bedding" },
  { icon: "🍖", title: "BBQ & Dining", desc: "Open-air BBQ stations, multi-cuisine restaurant, and private dining options" },
  { icon: "🔥", title: "Camfire Nights", desc: "Lakeside bonfire with live music, snacks, and stargazing under open sky" },
  { icon: "🌿", title: "Nature Trails", desc: "Guided walking trails through lush forests, bird watching, and meditation spots" },
  { icon: "🎣", title: "Fishing & Boating", desc: "Fully equipped fishing ponds and pedal boat rides in serene lake" },
  { icon: "🎉", title: "Events & Weddings", desc: "Premium event venue for up to 500 guests — weddings, anniversaries, parties" },
  { icon: "🏋️", title: "Adventure Zone", desc: "Rock climbing, zip-lining, and outdoor obstacle course for thrill seekers" },
  { icon: "🧘", title: "Spa & Wellness", desc: "Ayurvedic spa treatments, yoga sessions, and relaxation therapy" },
  { icon: "🎮", title: "Indoor Games", desc: "Table tennis, carrom, chess, billiards, and children's play area" },
  { icon: "🚐", title: "Transport", desc: "Shuttle service from Chattogram city and airport pickup available" },
  { icon: "📶", title: "Free WiFi", desc: "High-speed internet across the entire resort campus" },
];

const resortTestimonials = [
  { name: "Aminul Islam", text: "Best family getaway! The kids loved the pool and bonfire. We'll definitely come back.", rating: 5 },
  { name: "Sabrina Akter", text: "Corporate retreat was perfectly organized. Great food, activities, and professional staff.", rating: 5 },
  { name: "Tanvir Rahman", text: "The cottages were amazing — clean, spacious, and the garden view was breathtaking!", rating: 4 },
];

const ResortOverview = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { packages: resortPackages, loading } = useResortPackages();

  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-[26rem] flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80" alt="Resort" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 text-center text-primary-foreground px-4 max-w-3xl">
          <p className="text-secondary uppercase tracking-widest text-sm mb-3 font-medium">Captain Paradise</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-3">Resort & Nature Escape</h1>
          <p className="text-lg text-primary-foreground/80">Reconnect with nature in absolute luxury and tranquility</p>
          <p className="text-primary-foreground/60 mt-2 flex items-center justify-center gap-2 text-sm">
            <MapPin className="h-4 w-4" /> Near {projectInfo.location}
          </p>
        </div>
      </section>

      <section className="py-8 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Users, label: "Capacity", value: "500+ Guests" },
              { icon: Calendar, label: "Open", value: "Year-Round" },
              { icon: Star, label: "Rating", value: "4.8/5 Stars" },
              { icon: MapPin, label: "Location", value: "Chattogram" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-3 p-3">
                <s.icon className="h-5 w-5 text-secondary" />
                <div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="font-semibold text-sm">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold font-serif mb-4">Welcome to Captain Paradise Resort</h2>
          <p className="text-muted-foreground leading-relaxed">
            Nestled amidst lush greenery near Chattogram, Captain Paradise Resort offers a perfect blend of luxury and nature. 
            Whether you're looking for a peaceful family retreat, an adventurous day out, or a professional corporate event venue — 
            we've got the perfect package for you.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Our Packages</h2>
          {loading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {resortPackages.map((pkg) => (
                <Card key={pkg.id} className="overflow-hidden hover:shadow-xl transition-all group">
                  <div className="overflow-hidden relative">
                    {pkg.image && <img src={pkg.image} alt={pkg.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />}
                    <span className="absolute top-3 left-3 text-xs font-bold bg-secondary text-secondary-foreground px-3 py-1 rounded-full uppercase">{pkg.type}</span>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mt-1 mb-2">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{pkg.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {pkg.duration}</span>
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> Up to {pkg.max_guests}</span>
                    </div>
                    <div className="space-y-1 mb-4">
                      {(pkg.includes || []).map((item) => (
                        <div key={item} className="flex items-center gap-1.5 text-sm">
                          <CheckCircle className="h-3.5 w-3.5 text-secondary shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <span className="text-secondary font-bold text-xl">৳{pkg.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/person</span></span>
                      <Button asChild><Link to={`/resort/${pkg.id}`}>Book Now</Link></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-4">Facilities & Activities</h2>
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">Everything you need for the perfect getaway</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {resortFeatures.map((f) => (
              <div key={f.title} className="text-center p-5 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow border group">
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{f.icon}</div>
                <h4 className="font-semibold text-sm mb-1">{f.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {resortGallery.map((img, i) => (
              <div key={i} className="relative overflow-hidden rounded-lg cursor-pointer group aspect-[4/3]" onClick={() => setLightboxIndex(i)}>
                <img src={img} alt={`Resort ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Guest Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {resortTestimonials.map((t, i) => (
              <Card key={i} className="p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm mb-4">"{t.text}"</p>
                <p className="font-semibold text-sm">— {t.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold font-serif mb-4">Book Your Retreat Today</h2>
          <p className="text-primary-foreground/70 mb-6 max-w-lg mx-auto">For group bookings, corporate events, or special celebrations — contact us directly.</p>
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            {projectInfo.contactNumbers.map((num) => (
              <a key={num} href={`tel:${num.replace(/\s/g, "")}`} className="flex items-center gap-2 text-secondary font-semibold hover:underline text-lg">
                <Phone className="h-5 w-5" /> {num}
              </a>
            ))}
          </div>
          <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <Link to={resortPackages.length > 0 ? `/resort/${resortPackages[0].id}` : "/resort"}>Book Now</Link>
          </Button>
        </div>
      </section>

      <Dialog open={lightboxIndex !== null} onOpenChange={() => setLightboxIndex(null)}>
        <DialogContent className="max-w-4xl p-0 bg-primary/95 border-none">
          {lightboxIndex !== null && (
            <div className="relative">
              <img src={resortGallery[lightboxIndex]} alt="Gallery" className="w-full max-h-[85vh] object-contain" />
              <button onClick={() => setLightboxIndex((lightboxIndex - 1 + resortGallery.length) % resortGallery.length)} className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-primary/60 flex items-center justify-center text-primary-foreground hover:bg-primary/80"><ChevronLeft className="h-5 w-5" /></button>
              <button onClick={() => setLightboxIndex((lightboxIndex + 1) % resortGallery.length)} className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-primary/60 flex items-center justify-center text-primary-foreground hover:bg-primary/80"><ChevronRight className="h-5 w-5" /></button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ResortOverview;
