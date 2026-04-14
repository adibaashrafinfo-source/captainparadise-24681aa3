import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { propertyUnits, projectInfo, resortPackages, agroProducts, testimonials } from "@/data/mockData";
import { Star, Building2, Trees, ShoppingBag, Shield, Heart, Award } from "lucide-react";
import heroResort from "@/assets/hero-resort.jpg";
import heroAgro from "@/assets/hero-agro.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src={projectInfo.images.building3d} alt="Captain Paradise" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <p className="text-secondary uppercase tracking-widest text-sm mb-3 font-medium">{projectInfo.company}</p>
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4 font-serif">
            Premium Living, Nature Escape & <span className="text-secondary">Agro Experience</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8">
            Luxury apartments, breathtaking resort getaways, and farm-fresh livestock — all in one destination.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold">
              <Link to="/property">Explore Property</Link>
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

      {/* Property Preview */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Building2 className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3">Captain Paradise — Real Estate</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">12-storied luxury residential project at South Khulshi, Chattogram. 36 premium apartments with world-class amenities.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {propertyUnits.map((unit) => (
              <Card key={unit.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="overflow-hidden bg-muted">
                  <img src={unit.floorPlan} alt={unit.name} className="w-full h-48 object-contain p-2 group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                </div>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-lg mb-1">{unit.name} — {unit.size}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{unit.beds} Beds • {unit.toilets} Baths • Parking</p>
                  <div className="flex items-center justify-between">
                    <span className="text-secondary font-bold text-lg">৳{(unit.price / 100000).toFixed(0)} Lakh</span>
                    <Button asChild size="sm"><Link to={`/property/${unit.id}`}>View</Link></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg"><Link to="/property">View Full Project →</Link></Button>
          </div>
        </div>
      </section>

      {/* Resort Preview */}
      <section className="relative py-20 px-4">
        <img src={heroResort} alt="Resort" className="absolute inset-0 w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 container mx-auto">
          <div className="text-center mb-12">
            <Trees className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3 text-primary-foreground">Resort & Nature Escape</h2>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">Reconnect with nature through our curated resort packages.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resortPackages.map((pkg) => (
              <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <img src={pkg.image} alt={pkg.name} className="w-full h-48 object-cover" loading="lazy" />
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
              <Card key={p.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                </div>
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
              { icon: Award, title: "Premium Quality", desc: "Top-tier apartments, packages, and livestock" },
              { icon: Shield, title: "Trusted & Safe", desc: "Transparent dealing and legal documentation" },
              { icon: Heart, title: "Personalized Care", desc: "Tailored experiences for every customer" },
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
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-center mb-12">What Our Customers Say</h2>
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
      <section className="relative py-20 px-4">
        <img src={heroAgro} alt="Agro Farm" className="absolute inset-0 w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4 text-primary-foreground">Ready to Experience Paradise?</h2>
          <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">Book your apartment, plan your getaway, or shop premium livestock today.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <Link to="/property">View Property</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/resort">Resort Packages</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary/10">
              <Link to="/agro">Shop Agro</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
