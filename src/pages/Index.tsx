import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/mockData";
import { Star, Trees, ShoppingBag, Shield, Heart, Award, Loader2, Castle, MapPin, ArrowRight, Sparkles } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import { useResortPackages, useAgroProducts, useKingdomAttractions } from "@/hooks/usePublicData";
import { Reveal } from "@/hooks/useScrollReveal";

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

const SectionHeader = ({ eyebrow, title, desc, icon: Icon, light = false }: { eyebrow?: string; title: React.ReactNode; desc: string; icon?: any; light?: boolean }) => (
  <Reveal className="text-center mb-14">
    {Icon && (
      <div className={`inline-flex items-center justify-center h-14 w-14 rounded-2xl mb-4 ${light ? "bg-secondary/20" : "gradient-gold shadow-gold"}`}>
        <Icon className={`h-7 w-7 ${light ? "text-secondary" : "text-primary"}`} />
      </div>
    )}
    {eyebrow && <p className="text-secondary uppercase tracking-[0.25em] text-xs mb-3 font-semibold">{eyebrow}</p>}
    <h2 className={`text-3xl md:text-5xl font-bold font-serif mb-4 ${light ? "text-primary-foreground" : ""}`}>{title}</h2>
    <div className="section-divider w-24 mx-auto mb-4" />
    <p className={`max-w-2xl mx-auto ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{desc}</p>
  </Reveal>
);

const Index = () => {
  const { packages: resortPackages, loading: pkgLoading } = useResortPackages();
  const { products: agroProducts, loading: prodLoading } = useAgroProducts();
  const { attractions, loading: attrLoading } = useKingdomAttractions();
  const tickets = attractions.filter((a) => a.type === "ticket");

  return (
    <div className="min-h-screen">
      <HeroSlider />

      {/* Four Modules */}
      <section className="py-24 px-4 relative overflow-hidden" style={{ background: "var(--gradient-soft)" }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-3xl pointer-events-none" />
        <div className="container mx-auto relative">
          <SectionHeader
            eyebrow="Captain Group"
            title={<>Four Pillars, <span className="text-gradient-gold">One Vision</span></>}
            desc="From thrilling amusement to peaceful resorts, premium agro and prime real estate — explore everything Captain Group has to offer."
            icon={Sparkles}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((m, i) => (
              <Reveal key={m.id} delay={i * 100} variant="up">
                <Link to={m.href} className="group block h-full">
                  <div className="premium-card h-full">
                    <div className="relative h-52 overflow-hidden">
                      <img src={m.image} alt={m.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                      <div className="absolute top-3 right-3 gold-chip backdrop-blur-sm">{m.tagline}</div>
                      <div className="absolute bottom-4 left-4 right-4 text-primary-foreground">
                        <h3 className="font-bold font-serif text-2xl drop-shadow">{m.title}</h3>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 min-h-[2.5rem]">{m.desc}</p>
                      <span className="inline-flex items-center text-secondary font-semibold text-sm group-hover:gap-3 gap-1.5 transition-all">
                        {m.cta} <ArrowRight className="h-4 w-4" />
                      </span>
                    </CardContent>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kingdom highlight */}
      <section className="py-24 px-4 relative">
        <div className="container mx-auto">
          <SectionHeader
            eyebrow="Amusement Park"
            title={<>Captain Kingdom <span className="text-gradient-gold">Tickets</span></>}
            desc="Get your day pass online and skip the queue."
            icon={Castle}
          />
          {attrLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tickets.slice(0, 3).map((t, i) => (
                <Reveal key={t.id} delay={i * 120} variant="scale">
                  <div className="premium-card h-full p-6">
                    <span className="gold-chip mb-3">Ticket</span>
                    <h3 className="font-semibold font-serif text-xl mt-3 mb-2">{t.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 min-h-[2.5rem]">{t.description}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-border/50">
                      <span className="text-gradient-gold font-bold text-2xl">৳{t.price.toLocaleString()}</span>
                      <Button asChild size="sm" className="gradient-gold text-primary border-0 hover:opacity-90"><Link to="/kingdom">Book</Link></Button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
          <Reveal className="text-center mt-10">
            <Button asChild variant="outline" size="lg" className="border-secondary/40 hover:bg-secondary/10"><Link to="/kingdom">Explore Kingdom <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </Reveal>
        </div>
      </section>

      {/* Resort Preview */}
      <section className="relative py-24 px-4 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80" alt="Resort" className="absolute inset-0 w-full h-full object-cover scale-105" loading="lazy" />
        <div className="absolute inset-0 gradient-luxe opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(43_76%_53%/0.15),transparent_50%)]" />
        <div className="relative z-10 container mx-auto">
          <SectionHeader
            light
            eyebrow="Stay & Unwind"
            title={<>Resort & <span className="text-gradient-gold">Nature Escape</span></>}
            desc="Cottages, swimming pools, restaurant, water rides and kids play areas."
            icon={Trees}
          />
          {pkgLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-primary-foreground/50" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {resortPackages.slice(0, 3).map((pkg, i) => (
                <Reveal key={pkg.id} delay={i * 120} variant="up">
                  <div className="premium-card h-full">
                    {pkg.image && <img src={pkg.image} alt={pkg.name} className="w-full h-52 object-cover" loading="lazy" />}
                    <CardContent className="p-6">
                      <h3 className="font-semibold font-serif text-xl mb-1">{pkg.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{pkg.duration}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-border/50">
                        <span className="text-gradient-gold font-bold text-xl">৳{pkg.price.toLocaleString()}</span>
                        <Button asChild size="sm"><Link to={`/resort/${pkg.id}`}>Details</Link></Button>
                      </div>
                    </CardContent>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
          <Reveal className="text-center mt-10">
            <Button asChild size="lg" className="gradient-gold text-primary border-0 hover:opacity-90 shadow-gold"><Link to="/resort/booking">Book Facilities <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </Reveal>
        </div>
      </section>

      {/* Agro Preview */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <SectionHeader
            eyebrow="Farm to Table"
            title={<>Captain <span className="text-gradient-gold">Agro</span></>}
            desc="Each Qurbani animal has a unique code. Poultry, fruits and vegetables ready to ship."
            icon={ShoppingBag}
          />
          {prodLoading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {agroProducts.slice(0, 3).map((p, i) => (
                <Reveal key={p.id} delay={i * 120} variant="up">
                  <div className="premium-card group h-full">
                    <div className="overflow-hidden">
                      {p.image && <img src={p.image} alt={p.name} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />}
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className="gold-chip">{p.category}</span>
                        {p.unique_code && <span className="text-xs font-mono bg-primary/10 text-primary px-2 py-1 rounded">{p.unique_code}</span>}
                      </div>
                      <h3 className="font-semibold font-serif text-xl mb-1">{p.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{[p.breed, p.weight].filter(Boolean).join(" • ")}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-border/50">
                        <span className="text-gradient-gold font-bold text-xl">৳{p.price.toLocaleString()}</span>
                        <Button asChild size="sm"><Link to={`/agro/${p.id}`}>View</Link></Button>
                      </div>
                    </CardContent>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
          <Reveal className="text-center mt-10">
            <Button asChild variant="outline" size="lg" className="border-secondary/40 hover:bg-secondary/10"><Link to="/agro">Browse All Products <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </Reveal>
        </div>
      </section>

      {/* Valley Preview */}
      <section className="py-24 px-4 relative overflow-hidden" style={{ background: "var(--gradient-soft)" }}>
        <div className="container mx-auto relative">
          <SectionHeader
            eyebrow="Real Estate"
            title={<>Captain Valley — <span className="text-gradient-gold">Housing Society</span></>}
            desc="Plot booking, investment options and PWT (Plot With Title) registration services."
            icon={MapPin}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: "Plot Booking", desc: "Browse 2.5 to 20 katha plots", cta: "View Plots" },
              { title: "Invest in Plot", desc: "Secure long-term land investment", cta: "Invest Now" },
              { title: "PWT Booking", desc: "Plot With Title — registration & transfer", cta: "Learn More" },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 120} variant="scale">
                <div className="premium-card h-full text-center p-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl gradient-gold mb-4 shadow-gold">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-xl font-serif mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-5">{item.desc}</p>
                  <Button asChild variant="outline" size="sm" className="border-secondary/40 hover:bg-secondary/10"><Link to="/captain-valley">{item.cta}</Link></Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 relative overflow-hidden gradient-luxe text-primary-foreground">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(43_76%_53%/0.2),transparent_50%)]" />
        <div className="container mx-auto text-center relative">
          <Reveal>
            <p className="text-secondary uppercase tracking-[0.25em] text-xs mb-3 font-semibold">Our Promise</p>
            <h2 className="text-3xl md:text-5xl font-bold font-serif mb-4">Why Choose <span className="text-gradient-gold">Captain Group</span></h2>
            <div className="section-divider w-24 mx-auto mb-14" />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "Premium Quality", desc: "Top-tier offerings across all four modules" },
              { icon: Shield, title: "Trusted & Safe", desc: "Transparent dealings and legal documentation" },
              { icon: Heart, title: "Personalized Care", desc: "Tailored experiences for every customer" },
              { icon: Star, title: "5-Star Reviews", desc: "Loved by hundreds of happy customers" },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 100} variant="up">
                <div className="flex flex-col items-center gap-3 group">
                  <div className="h-20 w-20 rounded-2xl gradient-gold flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform duration-500 animate-float">
                    <f.icon className="h-9 w-9 text-primary" />
                  </div>
                  <h3 className="font-semibold font-serif text-xl mt-2">{f.title}</h3>
                  <p className="text-primary-foreground/70 text-sm">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <SectionHeader
            eyebrow="Testimonials"
            title={<>What Our <span className="text-gradient-gold">Customers Say</span></>}
            desc="Real stories from guests, homeowners and shoppers across Captain Group."
            icon={Star}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 80} variant="up">
                <div className="premium-card h-full p-6">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 italic leading-relaxed">"{t.text}"</p>
                  <p className="font-semibold text-sm text-secondary">— {t.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
