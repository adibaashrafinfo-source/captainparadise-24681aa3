import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { rooms, resortPackages, agroProducts, testimonials } from "@/data/mockData";
import { Star, Hotel, Trees, ShoppingBag, Shield, Heart, Award } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920')" }}
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4 font-serif">
            Luxury Stay Meets Nature & <span className="text-secondary">Agro Experience</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8">
            Premium hotel rooms, breathtaking resort getaways, and farm-fresh livestock — all in one destination.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold">
              <Link to="/hotel">Explore Hotel</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/resort">Visit Resort</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary/10">
              <Link to="/agro">Shop Agro</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Hotel Preview */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Hotel className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3">Premium Hotel Rooms</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Experience world-class comfort with our carefully designed rooms.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rooms.slice(0, 3).map((room) => (
              <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <img src={room.image} alt={room.name} className="w-full h-48 object-cover" />
                <CardContent className="p-5">
                  <h3 className="font-semibold text-lg mb-1">{room.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{room.amenities.slice(0, 4).join(" • ")}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-secondary font-bold text-lg">৳{room.price.toLocaleString()}/night</span>
                    <Button asChild size="sm"><Link to={`/hotel/${room.id}`}>View</Link></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg"><Link to="/hotel">View All Rooms →</Link></Button>
          </div>
        </div>
      </section>

      {/* Resort Preview */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Trees className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3">Resort & Nature Escape</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Reconnect with nature through our curated resort packages.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resortPackages.map((pkg) => (
              <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <img src={pkg.image} alt={pkg.name} className="w-full h-48 object-cover" />
                <CardContent className="p-5">
                  <h3 className="font-semibold text-lg mb-1">{pkg.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{pkg.duration}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-secondary font-bold text-lg">৳{pkg.price.toLocaleString()}/person</span>
                    <Button asChild size="sm"><Link to={`/resort/${pkg.id}`}>Details</Link></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Agro Preview */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <ShoppingBag className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3">Agro Farm Products</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Premium, healthy cows and goats raised with care on our farm.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {agroProducts.slice(0, 4).map((p) => (
              <Card key={p.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <img src={p.image} alt={p.name} className="w-full h-44 object-cover" />
                <CardContent className="p-4">
                  <span className="text-xs font-medium bg-secondary/20 text-secondary-foreground px-2 py-1 rounded-full uppercase">{p.category}</span>
                  <h3 className="font-semibold mt-2 mb-1">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.weight} • {p.age}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-secondary font-bold">৳{p.price.toLocaleString()}</span>
                    <Button asChild size="sm" variant="outline"><Link to={`/agro/${p.id}`}>View</Link></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg"><Link to="/agro">Browse All Products →</Link></Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-12">Why Choose <span className="text-secondary">Captain Paradise</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "Premium Quality", desc: "Top-tier rooms, packages, and livestock" },
              { icon: Shield, title: "Trusted & Safe", desc: "Secure bookings and healthy animals" },
              { icon: Heart, title: "Personalized Care", desc: "Tailored experiences for every guest" },
              { icon: Star, title: "5-Star Reviews", desc: "Loved by hundreds of happy customers" },
            ].map((f) => (
              <div key={f.title} className="flex flex-col items-center gap-3">
                <div className="h-16 w-16 rounded-full bg-secondary/20 flex items-center justify-center">
                  <f.icon className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="text-primary-foreground/70 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-center mb-12">What Our Guests Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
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

      {/* CTA */}
      <section className="py-20 px-4 bg-secondary/10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">Ready to Experience Paradise?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Book your stay, plan your getaway, or shop premium livestock today.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <Link to="/hotel">Book Hotel</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/resort">Resort Packages</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
