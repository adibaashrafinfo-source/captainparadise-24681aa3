import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MapPin, Ruler, Phone, Loader2, CheckCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const statusColors: Record<string, string> = {
  available: "bg-green-100 text-green-800",
  sold: "bg-red-100 text-red-800",
  reserved: "bg-yellow-100 text-yellow-800",
};

const PlotDetail = () => {
  const { id } = useParams();
  const [inquiryForm, setInquiryForm] = useState({ name: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const { data: plot, isLoading } = useQuery({
    queryKey: ["plot", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("plots").select("*").eq("id", id).single();
      if (error) throw error;
      return data;
    },
  });

  const handleInquiry = async () => {
    if (!inquiryForm.name || !inquiryForm.phone) { toast.error("Please enter name and phone number"); return; }
    setSubmitting(true);
    const { error } = await supabase.from("bookings").insert({
      type: "plot",
      item_id: plot?.id,
      item_name: `Plot ${plot?.plot_number} (${plot?.size_katha} Katha)`,
      guest_name: inquiryForm.name,
      phone: inquiryForm.phone,
      email: inquiryForm.message,
      total_price: Number(plot?.total_price) || 0,
    });
    setSubmitting(false);
    if (error) { toast.error("Failed to send inquiry"); return; }
    toast.success("Inquiry sent successfully!");
    setInquiryForm({ name: "", phone: "", message: "" });
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center pt-16"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (!plot) return <div className="min-h-screen flex items-center justify-center pt-16"><p>Plot not found</p></div>;

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <Link to="/captain-valley" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-secondary mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" /> All Plots
          </Link>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold font-serif mb-2">Plot {plot.plot_number}</h1>
              <p className="text-primary-foreground/70">{plot.location || "Captain Valley"}</p>
            </div>
            <Badge className={`${statusColors[plot.status]} text-base px-4 py-1`}>{plot.status}</Badge>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            {plot.image && <img src={plot.image} alt={`Plot ${plot.plot_number}`} className="w-full rounded-xl shadow-lg" />}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Ruler, label: "Size", value: `${plot.size_katha} Katha` },
                { icon: MapPin, label: "Location", value: plot.location || "Captain Valley" },
                { icon: Phone, label: "Price/Katha", value: `৳${Number(plot.price_per_katha).toLocaleString()}` },
                { icon: CheckCircle, label: "Type", value: plot.type },
              ].map((d) => (
                <Card key={d.label}>
                  <CardContent className="p-4 text-center">
                    <d.icon className="h-6 w-6 mx-auto mb-2 text-secondary" />
                    <p className="text-xs text-muted-foreground">{d.label}</p>
                    <p className="font-bold text-sm">{d.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {plot.description && (
              <div>
                <h2 className="text-xl font-bold font-serif mb-3">Description</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{plot.description}</p>
              </div>
            )}

            {plot.features && plot.features.length > 0 && (
              <div>
                <h2 className="text-xl font-bold font-serif mb-3">Features</h2>
                <div className="grid grid-cols-2 gap-2">
                  {plot.features.map((f: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-secondary" /> {f}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="border-secondary/30">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Total Price</p>
                <p className="text-3xl font-bold text-secondary mb-4">৳{Number(plot.total_price).toLocaleString()}</p>
                <div className="space-y-2 text-sm text-muted-foreground mb-6">
                  <p>📐 {plot.size_katha} Katha × ৳{Number(plot.price_per_katha).toLocaleString()}/Katha</p>
                </div>

                <h3 className="font-semibold mb-3">Send an Inquiry</h3>
                <div className="space-y-3">
                  <Input placeholder="Your Name" value={inquiryForm.name} onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })} />
                  <Input placeholder="Phone Number" value={inquiryForm.phone} onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })} />
                  <Textarea placeholder="Message (optional)" value={inquiryForm.message} onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })} />
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={handleInquiry} disabled={submitting || plot.status === "sold"}>
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                    {plot.status === "sold" ? "Sold Out" : "Send Inquiry"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Direct Contact</h3>
                <a href="tel:+8801881637074" className="flex items-center gap-2 text-sm hover:text-secondary transition-colors mb-2">
                  <Phone className="h-4 w-4 text-secondary" /> +880 1881-637074
                </a>
                <a href="https://wa.me/8801881637074" target="_blank" rel="noopener noreferrer" className="inline-block mt-2">
                  <Button variant="outline" className="w-full">💬 Message on WhatsApp</Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlotDetail;
