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

  const uniqueSizes = [...new Set(plots.map((p: any) => String(p.size_katha)))].sort((a, b) => Number(a) - Number(b));

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-secondary/20 text-secondary mb-4">🏡 Housing Project</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Captain Valley</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">
            প্রকৃতির কোলে আপনার স্বপ্নের বাড়ি। বিভিন্ন সাইজের প্লট পছন্দ করুন এবং নিজের মতো গড়ে তুলুন আপনার আবাস।
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: TreePine, label: "সবুজ পরিবেশ", desc: "প্রকৃতি ঘেরা লোকেশন" },
              { icon: Home, label: "নিরাপদ আবাসন", desc: "২৪/৭ নিরাপত্তা ব্যবস্থা" },
              { icon: Ruler, label: "বিভিন্ন সাইজ", desc: "২.৫ থেকে ২০ কাঠা" },
              { icon: MapPin, label: "সুবিধাজনক অবস্থান", desc: "সকল সুবিধা কাছে" },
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
              <Input placeholder="প্লট নম্বর খুঁজুন..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={sizeFilter} onValueChange={setSizeFilter}>
              <SelectTrigger className="w-40"><Filter className="h-4 w-4 mr-2" /><SelectValue placeholder="সাইজ" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">সকল সাইজ</SelectItem>
                {uniqueSizes.map((s) => <SelectItem key={s} value={s}>{s} কাঠা</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40"><SelectValue placeholder="স্ট্যাটাস" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">সকল স্ট্যাটাস</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="sold">Sold</SelectItem>
                <SelectItem value="reserved">Reserved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40"><SelectValue placeholder="ধরন" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">সকল ধরন</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <p className="text-sm text-muted-foreground mb-4">{filteredPlots.length} টি প্লট পাওয়া গেছে</p>

          {isLoading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
          ) : filteredPlots.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">কোনো প্লট পাওয়া যায়নি।</div>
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
                        <p>📐 {plot.size_katha} কাঠা</p>
                        <p>💰 ৳{Number(plot.price_per_katha).toLocaleString()}/কাঠা</p>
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
          <h2 className="text-3xl font-bold font-serif mb-4">কিস্তি সুবিধা</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">সহজ কিস্তিতে প্লট কিনুন। ডাউন পেমেন্ট দিয়ে বাকি টাকা মাসিক কিস্তিতে পরিশোধ করুন।</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { label: "ডাউন পেমেন্ট", value: "৩০%", desc: "মোট মূল্যের" },
              { label: "কিস্তির সময়", value: "৩ বছর", desc: "মাসিক কিস্তি" },
              { label: "সুদের হার", value: "০%", desc: "কোনো সুদ নেই" },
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
