import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { projectInfo, testimonials } from "@/data/mockData";
import { Star, Trees, ShoppingBag, Shield, Heart, Award, Loader2, Ferris, Castle, MapPin, ArrowRight } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import { useResortPackages, useAgroProducts, useKingdomAttractions } from "@/hooks/usePublicData";

const modules = [
  {
    id: "kingdom",
    title: "Captain Kingdom",
    tagline: "Amusement Park",
    desc: "A park as magnificent as Foy's Lake — rides, attractions and family fun.",
    image: "https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=1200&q=80",
    href: "/kingdom",
    cta: "Explore Park",
  },
  {
    id: "resort",
    title: "Resort & Booking",
    tagline: "Cottages, Suites & Pool",
    desc: "Cottages, swimming pools, restaurant, water rides and overnight stays.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80",
    href: "/resort/booking",
    cta: "Book Now",
  },
  {
    id: "agro",
    title: "Captain Agro",
    tagline: "Farm Fresh & Qurbani",
    desc: "Livestock with unique codes, poultry, fresh fruits and organic vegetables.",
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1200&q=80",
    href: "/agro",
    cta: "Shop Agro",
  },
  {
    id: "valley",
    title: "Captain Valley",
    tagline: "Housing Society",
    desc: "Plot booking, investment opportunities and PWT (Plot With Title) services.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    href: "/captain-valley",
    cta: "View Plots",
  },
];

const Index = () => {
  const { packages: resortPackages, loading: pkgLoading } = useResortPackages();
  const { products: agroProducts, loading: prodLoading } = useAgroProducts();
  const { attractions, loading: attrLoading } = useKingdomAttractions();
  const tickets = attractions.filter((a) => a.type === "ticket");

  return (
    <div className="min-h-screen">
      <HeroSlider />

      {/* Four Modules */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <p className="text-secondary uppercase tracking-widest text-sm mb-2 font-medium">Captain Group</p>
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3">Four Pillars, One Vision</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">From thrilling amusement to peaceful resorts, premium agro and prime real estate — explore everything Captain Group has to offer.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((m) => (
              <Link key={m.id} to={m.href} className="group">
                <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-300 border-secondary/10">
                  <div className="relative h-48 overflow-hidden">
                    <img src={m.image} alt={m.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-primary-foreground">
                      <p className="text-xs uppercase tracking-wider text-secondary font-medium mb-1">{m.tagline}</p>
                      <h3 className="font-bold font-serif text-xl">{m.title}</h3>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{m.desc}</p>
                    <span className="inline-flex items-center text-secondary font-semibold text-sm group-hover:gap-2 gap-1 transition-all">
                      {m.cta} <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Kingdom highlight */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Castle className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3">Captain Kingdom Tickets</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Get your day pass online and skip the queue.</p>
          </div>
          {attrLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tickets.slice(0, 3).map((t) => (
                <Card key={t.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <span className="text-xs font-medium bg-secondary/20 text-secondary px-2 py-1 rounded-full uppercase">Ticket</span>
                    <h3 className="font-semibold text-lg mt-2 mb-1">{t.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{t.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-secondary font-bold text-xl">৳{t.price.toLocaleString()}</span>
                      <Button asChild size="sm"><Link to="/kingdom">Book</Link></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg"><Link to="/kingdom">Explore Kingdom →</Link></Button>
          </div>
        </div>
      </section>

      {/* Resort Preview */}
      <section className="relative py-20 px-4">
        <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80" alt="Resort" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 container mx-auto">
          <div className="text-center mb-12">
            <Trees className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3 text-primary-foreground">Resort & Nature Escape</h2>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">Cottages, swimming pools, restaurant, water rides and kids play areas.</p>
          </div>
          {pkgLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-primary-foreground/50" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {resortPackages.slice(0, 3).map((pkg) => (
                <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  {pkg.image && <img src={pkg.image} alt={pkg.name} className="w-full h-48 object-cover" loading="lazy" />}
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
          )}
          <div className="text-center mt-8">
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90"><Link to="/resort/booking">Book Facilities →</Link></Button>
          </div>
        </div>
      </section>

      {/* Agro Preview */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <ShoppingBag className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3">Captain Agro</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Each Qurbani animal has a unique code. Poultry, fruits and vegetables ready to ship.</p>
          </div>
          {prodLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {agroProducts.slice(0, 3).map((p) => (
                <Card key={p.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="overflow-hidden">
                    {p.image && <img src={p.image} alt={p.name} className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />}
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium bg-secondary/20 text-secondary px-2 py-1 rounded-full uppercase">{p.category}</span>
                      {p.unique_code && <span className="text-xs font-mono bg-primary/10 text-primary px-2 py-1 rounded">{p.unique_code}</span>}
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{p.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{[p.breed, p.weight].filter(Boolean).join(" • ")}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-secondary font-bold text-lg">৳{p.price.toLocaleString()}</span>
                      <Button asChild size="sm"><Link to={`/agro/${p.id}`}>View</Link></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg"><Link to="/agro">Browse All Products →</Link></Button>
          </div>
        </div>
      </section>

      {/* Valley Preview */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <MapPin className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3">Captain Valley — Housing Society</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Plot booking, investment options and PWT (Plot With Title) registration services.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Plot Booking", desc: "Browse 2.5 to 20 katha plots", cta: "View Plots" },
              { title: "Invest in Plot", desc: "Secure long-term land investment", cta: "Invest Now" },
              { title: "PWT Booking", desc: "Plot With Title — registration & transfer", cta: "Learn More" },
            ].map((item) => (
              <Card key={item.title} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg font-serif mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{item.desc}</p>
                  <Button asChild variant="outline" size="sm"><Link to="/captain-valley">{item.cta}</Link></Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-12">Why Choose <span className="text-secondary">Captain Group</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "Premium Quality", desc: "Top-tier offerings across all four modules" },
              { icon: Shield, title: "Trusted & Safe", desc: "Transparent dealings and legal documentation" },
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
    </div>
  );
};

export default Index;
