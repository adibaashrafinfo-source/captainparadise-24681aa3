import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Search, Filter, TreePine, Home, Ruler, Loader2 } from "lucide-react";
import valleyAerial from "@/assets/valley-aerial.jpg";

const statusColors: Record<string, string> = {
  available: "bg-green-100 text-green-800",
  sold: "bg-red-100 text-red-800",
  reserved: "bg-yellow-100 text-yellow-800",
};

const CaptainValley = () => {
  const [sizeFilter, setSizeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [search, setSearch] = useState("");

  const { data: plots = [], isLoading } = useQuery({
    queryKey: ["plots"],
    queryFn: async () => {
      const { data, error } = await supabase.from("plots").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const filteredPlots = useMemo(() => {
    return plots.filter((p: any) => {
      if (sizeFilter !== "all" && Number(p.size_katha) !== Number(sizeFilter)) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (typeFilter !== "all" && p.type !== typeFilter) return false;
      if (search && !p.plot_number.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [plots, sizeFilter, statusFilter, typeFilter, search]);

  const ALLOWED_SIZES = ["2.5", "3", "5", "10", "20"];
  const uniqueSizes = ALLOWED_SIZES.filter((s) => plots.some((p: any) => String(p.size_katha) === s));

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative text-primary-foreground py-24 overflow-hidden">
        <img src={valleyAerial} alt="Captain Valley aerial view" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-luxe opacity-90" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="bg-secondary/20 text-secondary mb-4 border-secondary/30">🏡 Housing Society</Badge>
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-4">Captain <span className="text-gradient-gold">Valley</span></h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Your dream home in the lap of nature. Plots from 2.5 to 20 Katha — booking, investment and PWT (Plot With Title) services.
          </p>
        </div>
      </section>

      {/* Visual showcase */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="relative rounded-2xl overflow-hidden shadow-elegant group">
            <img src={valleyAerial} alt="Captain Valley housing society aerial drone view" className="w-full h-72 md:h-[28rem] object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-primary-foreground">
              <span className="gold-chip mb-2">AI Aerial Preview</span>
              <h2 className="text-2xl md:text-3xl font-bold font-serif">Live the Premium Lifestyle</h2>
              <p className="text-primary-foreground/80 max-w-xl text-sm md:text-base">Spacious plots, lush greenery, gated security and modern infrastructure — all in one place.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Three offerings per PDF */}
      <section className="py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
          {[
            { title: "Plot Booking", desc: "Browse and reserve your dream plot — 2.5 to 20 katha sizes available.", cta: "Browse Plots Below" },
            { title: "Invest in Plot", desc: "Secure long-term land investment with assured appreciation. Speak to our investment advisor.", cta: "Inquire About Investment" },
            { title: "PWT Booking", desc: "Plot With Title — full registration and title transfer service handled end-to-end.", cta: "Inquire About PWT" },
          ].map((item) => (
            <Card key={item.title} className="text-center hover:shadow-lg transition-shadow border-secondary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg font-serif mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.desc}</p>
                <Button asChild variant="outline" size="sm"><a href="/contact">{item.cta}</a></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: TreePine, label: "Green Environment", desc: "Surrounded by nature" },
              { icon: Home, label: "Secure Living", desc: "24/7 security service" },
              { icon: Ruler, label: "Various Sizes", desc: "2.5 to 20 katha plots" },
              { icon: MapPin, label: "Prime Location", desc: "All amenities nearby" },
            ].map((f) => (
              <div key={f.label} className="text-center p-4">
                <f.icon className="h-8 w-8 mx-auto mb-2 text-secondary" />
                <p className="font-semibold text-sm">{f.label}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search plot number..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={sizeFilter} onValueChange={setSizeFilter}>
              <SelectTrigger className="w-40"><Filter className="h-4 w-4 mr-2" /><SelectValue placeholder="Size" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sizes</SelectItem>
                {uniqueSizes.map((s) => <SelectItem key={s} value={s}>{s} Katha</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="sold">Sold</SelectItem>
                <SelectItem value="reserved">Reserved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40"><SelectValue placeholder="Type" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <p className="text-sm text-muted-foreground mb-4">{filteredPlots.length} plot{filteredPlots.length !== 1 ? "s" : ""} found</p>

          {isLoading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
          ) : filteredPlots.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">No plots found.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlots.map((plot: any) => (
                <Link key={plot.id} to={`/captain-valley/${plot.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    {plot.image ? (
                      <img src={plot.image} alt={plot.plot_number} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                        <MapPin className="h-12 w-12 text-primary/30" />
                      </div>
                    )}
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold font-serif text-lg">Plot {plot.plot_number}</h3>
                        <Badge className={statusColors[plot.status] || ""}>{plot.status}</Badge>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>📐 {plot.size_katha} Katha</p>
                        <p>💰 ৳{Number(plot.price_per_katha).toLocaleString()}/Katha</p>
                        {plot.location && <p>📍 {plot.location}</p>}
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-lg font-bold text-secondary">৳{Number(plot.total_price).toLocaleString()}</span>
                        <Badge variant="outline" className="text-xs uppercase">{plot.type}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Installment Plan */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold font-serif mb-4">Easy Installment Plan</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Buy your plot with flexible installments. Pay a down payment and settle the rest in convenient monthly installments.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { label: "Down Payment", value: "30%", desc: "Of total price" },
              { label: "Installment Period", value: "3 Years", desc: "Monthly payments" },
              { label: "Interest Rate", value: "0%", desc: "No interest charged" },
            ].map((i) => (
              <Card key={i.label}>
                <CardContent className="p-6 text-center">
                  <p className="text-3xl font-bold text-secondary mb-1">{i.value}</p>
                  <p className="font-semibold">{i.label}</p>
                  <p className="text-sm text-muted-foreground">{i.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaptainValley;
