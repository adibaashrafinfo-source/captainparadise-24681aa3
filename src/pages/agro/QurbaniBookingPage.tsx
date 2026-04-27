import { useState, useMemo } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2, ArrowLeft, ShieldCheck, Award, Truck, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

const SHARE_PRICES = [15000, 20000, 25000];
const SHARE_COUNTS = [1, 2, 3, 4, 5, 6, 7];
const formatBn = (n: number) => n.toLocaleString("bn-BD");

const QurbaniBookingPage = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();

  if (type !== "solo" && type !== "shared") {
    return <Navigate to="/agro" replace />;
  }

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [pricePerShare, setPricePerShare] = useState(20000);
  const [shareCount, setShareCount] = useState(1);
  const [budget, setBudget] = useState("");
  const [processingOption, setProcessingOption] = useState<"self" | "service">("self");
  const [submitting, setSubmitting] = useState(false);

  const totalShared = useMemo(() => pricePerShare * shareCount, [pricePerShare, shareCount]);

  const handleSubmit = async () => {
    if (!name.trim() || name.length > 100) return toast.error("সঠিক নাম লিখুন");
    if (!/^[0-9+\-\s()]{6,20}$/.test(mobile)) return toast.error("সঠিক মোবাইল নম্বর লিখুন");
    if (!address.trim() || address.length > 500) return toast.error("ঠিকানা লিখুন");
    if (note.length > 1000) return toast.error("নোট অনেক বড়");

    setSubmitting(true);
    try {
      const payload: any = {
        name: name.trim(), mobile: mobile.trim(), address: address.trim(),
        type, note: note.trim() || null,
      };
      if (type === "shared") {
        payload.price_per_share = pricePerShare;
        payload.share_count = shareCount;
        payload.total_price = totalShared;
      } else {
        payload.budget = budget.trim() || null;
        payload.processing_option = processingOption;
      }
      const { error } = await supabase.from("qurbani_bookings").insert(payload);
      if (error) throw error;
      navigate("/agro/qurbani/thank-you", {
        state: {
          name: name.trim(),
          type,
          total: type === "shared" ? totalShared : null,
        },
      });
    } catch (e: any) {
      toast.error(e.message || "বুকিং জমা দিতে সমস্যা হয়েছে");
    } finally {
      setSubmitting(false);
    }
  };

  const isSolo = type === "solo";

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-b from-background to-muted/30">
      <section className="bg-primary text-primary-foreground py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--secondary)/0.18),transparent_60%)]" />
        <div className="container mx-auto max-w-3xl relative">
          <Button
            variant="ghost" size="sm"
            onClick={() => navigate("/agro")}
            className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> ফিরে যান
          </Button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/40 text-secondary text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Sparkles className="h-3 w-3" /> Qurbani 1446 · 2026
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-serif mb-2">
            {isSolo ? "একা কোরবানী বুকিং" : "ভাগে কোরবানী বুকিং"}
          </h1>
          <p className="text-primary-foreground/80">
            {isSolo
              ? "সম্পূর্ণ একটি গরু আপনার নামে — আপনার তথ্য দিন।"
              : "৭ ভাগের মধ্যে আপনার অংশ নিন — আপনার তথ্য দিন।"}
          </p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { Icon: ShieldCheck, label: "১০০% হালাল" },
                { Icon: Award, label: "প্রিমিয়াম জাতের গরু" },
                { Icon: Truck, label: "নিরাপদ ডেলিভারি" },
              ].map((t) => (
                <div key={t.label} className="flex items-center gap-2 justify-center rounded-xl border bg-card px-3 py-3 shadow-sm">
                  <t.Icon className="h-4 w-4 text-secondary shrink-0" />
                  <span className="text-xs md:text-sm font-medium">{t.label}</span>
                </div>
              ))}
            </div>

            <Card className="p-6 md:p-8 rounded-2xl border-2 border-primary/10 shadow-xl">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label>নাম <span className="text-destructive">*</span></Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} maxLength={100} placeholder="পূর্ণ নাম" />
                </div>
                <div className="space-y-2">
                  <Label>মোবাইল <span className="text-destructive">*</span></Label>
                  <Input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} maxLength={20} placeholder="01XXXXXXXXX" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label>ঠিকানা <span className="text-destructive">*</span></Label>
                  <Textarea value={address} onChange={(e) => setAddress(e.target.value)} rows={2} maxLength={500} />
                </div>
              </div>

              {!isSolo ? (
                <div className="mt-6 pt-6 border-t space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label>প্রতি ভাগের মূল্য</Label>
                      <Select value={String(pricePerShare)} onValueChange={(v) => setPricePerShare(Number(v))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {SHARE_PRICES.map((p) => <SelectItem key={p} value={String(p)}>৳ {formatBn(p)}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>ভাগের সংখ্যা</Label>
                      <Select value={String(shareCount)} onValueChange={(v) => setShareCount(Number(v))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {SHARE_COUNTS.map((c) => <SelectItem key={c} value={String(c)}>{formatBn(c)} ভাগ</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-6 text-center shadow-xl">
                    <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-1 font-semibold">মোট আনুমানিক মূল্য</p>
                    <p className="text-4xl font-bold font-serif text-secondary">৳ {formatBn(totalShared)}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-6 pt-6 border-t space-y-5">
                  <div className="space-y-2">
                    <Label>আনুমানিক বাজেট</Label>
                    <Input value={budget} onChange={(e) => setBudget(e.target.value)} maxLength={100} placeholder="যেমন: ৮০,০০০ টাকা" />
                  </div>
                  <div className="space-y-3">
                    <Label>প্রসেসিং অপশন</Label>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {[
                        { id: "self" as const, icon: "✅", title: "নিজ দায়িত্বে প্রসেস করবো" },
                        { id: "service" as const, icon: "🔪", title: "প্রসেসিং সার্ভিস নিবো" },
                      ].map((p) => {
                        const sel = processingOption === p.id;
                        return (
                          <button type="button" key={p.id} onClick={() => setProcessingOption(p.id)}
                            className={cn(
                              "text-left rounded-xl border-2 p-4 transition-all flex items-center gap-3",
                              sel ? "border-secondary bg-secondary/5 shadow-md" : "border-border hover:border-secondary/40"
                            )}>
                            <span className="text-2xl">{p.icon}</span>
                            <span className="text-sm font-medium flex-1">{p.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-2">
                <Label>নোট (ঐচ্ছিক)</Label>
                <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={1000} />
              </div>

              <Button onClick={handleSubmit} disabled={submitting} size="lg" className="w-full mt-6 h-12 text-base font-semibold">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "বুকিং সাবমিট করুন"}
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default QurbaniBookingPage;
