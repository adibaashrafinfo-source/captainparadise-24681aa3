import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Users, User, Sparkles, ArrowRight, ShieldCheck, Award, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

type BookingType = "solo" | "shared" | null;

const SHARE_PRICES = [15000, 20000, 25000];
const SHARE_COUNTS = [1, 2, 3];

const formatBn = (n: number) => n.toLocaleString("bn-BD");

const QurbaniBookingSection = () => {
  const [type, setType] = useState<BookingType>(null);
  const [submitting, setSubmitting] = useState(false);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  const [pricePerShare, setPricePerShare] = useState<number>(20000);
  const [shareCount, setShareCount] = useState<number>(1);

  const [budget, setBudget] = useState("");
  const [processingOption, setProcessingOption] = useState<"self" | "service">("self");

  const totalShared = useMemo(() => pricePerShare * shareCount, [pricePerShare, shareCount]);

  const resetForm = () => {
    setName(""); setMobile(""); setAddress(""); setNote("");
    setBudget(""); setProcessingOption("self");
    setPricePerShare(20000); setShareCount(1);
  };

  const validate = () => {
    if (!name.trim() || name.length > 100) { toast.error("সঠিক নাম লিখুন"); return false; }
    if (!/^[0-9+\-\s()]{6,20}$/.test(mobile)) { toast.error("সঠিক মোবাইল নম্বর লিখুন"); return false; }
    if (!address.trim() || address.length > 500) { toast.error("ঠিকানা লিখুন"); return false; }
    if (type === "solo" && budget.trim().length > 100) { toast.error("বাজেট সঠিকভাবে লিখুন"); return false; }
    if (note.length > 1000) { toast.error("নোট অনেক বড় হয়েছে"); return false; }
    return true;
  };

  const handleSubmit = async () => {
    if (!type) return;
    if (!validate()) return;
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
      toast.success("আপনার বুকিং সফলভাবে জমা হয়েছে! আমরা শীঘ্রই যোগাযোগ করবো।", { duration: 5000 });
      resetForm();
      setType(null);
    } catch (e: any) {
      toast.error(e.message || "বুকিং জমা দিতে সমস্যা হয়েছে");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_60%),radial-gradient(ellipse_at_bottom,hsl(var(--secondary)/0.08),transparent_60%)] bg-background">
      {/* luxurious decorative layer */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="container mx-auto max-w-5xl relative">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-secondary/20 via-secondary/15 to-secondary/20 text-foreground border border-secondary/40 text-xs font-semibold uppercase tracking-[0.2em] mb-5 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-secondary" /> Qurbani 1446 · 2026
          </div>
          <h2 className="text-4xl md:text-6xl font-bold font-serif text-primary mb-4 leading-tight">
            কোরবানী বুকিং করুন
          </h2>
          <div className="mx-auto h-[2px] w-24 bg-gradient-to-r from-transparent via-secondary to-transparent mb-5" />
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            আপনার পছন্দমতো কোরবানীর ব্যবস্থা করুন সহজেই — স্বচ্ছ মূল্য, যত্নসহ প্রসেসিং এবং বিশ্বস্ত সেবা।
          </p>
        </motion.div>

        {/* trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-10"
        >
          {[
            { Icon: ShieldCheck, label: "১০০% হালাল গ্যারান্টি" },
            { Icon: Award, label: "প্রিমিয়াম জাতের গরু" },
            { Icon: Truck, label: "নিরাপদ ডেলিভারি" },
          ].map((t) => (
            <div key={t.label} className="flex items-center gap-2 md:gap-3 justify-center rounded-xl border border-border/60 bg-card/60 backdrop-blur px-3 py-3 shadow-sm">
              <t.Icon className="h-5 w-5 text-secondary shrink-0" />
              <span className="text-xs md:text-sm font-medium text-foreground/90">{t.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Step 1 — option cards */}
        <div className="grid md:grid-cols-2 gap-5 mb-8">
          {[
            { id: "solo" as const, icon: "🐄", title: "একা কোরবানী দিতে চাই", desc: "সম্পূর্ণ একটি গরু আপনার নামে", tag: "Premium" },
            { id: "shared" as const, icon: "👥", title: "ভাগে কোরবানী দিতে চাই", desc: "৭ ভাগের মধ্যে আপনার অংশ নিন", tag: "জনপ্রিয়" },
          ].map((opt) => {
            const active = type === opt.id;
            return (
              <motion.button
                key={opt.id}
                onClick={() => setType(opt.id)}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "group relative text-left rounded-2xl border-2 p-6 md:p-7 transition-all duration-300 overflow-hidden",
                  active
                    ? "border-secondary bg-gradient-to-br from-card to-secondary/5 shadow-[0_0_0_4px_hsl(var(--secondary)/0.15),0_25px_50px_-15px_hsl(var(--primary)/0.4)]"
                    : "border-border bg-card hover:border-secondary/50 shadow-sm hover:shadow-xl"
                )}
              >
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-secondary/15 text-secondary border border-secondary/30">
                  {opt.tag}
                </div>
                {active && (
                  <motion.div
                    layoutId="active-glow"
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/10 -z-10"
                  />
                )}
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "flex h-16 w-16 items-center justify-center rounded-2xl text-3xl transition-all",
                    active ? "bg-gradient-to-br from-secondary/25 to-primary/15 scale-110 shadow-lg" : "bg-muted group-hover:scale-105"
                  )}>
                    {opt.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg md:text-xl font-bold font-serif text-foreground mb-1">{opt.title}</h3>
                    <p className="text-sm text-muted-foreground">{opt.desc}</p>
                  </div>
                  <div className={cn(
                    "h-6 w-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors mt-1",
                    active ? "border-secondary bg-secondary" : "border-muted-foreground/30"
                  )}>
                    {active && <CheckCircle2 className="h-4 w-4 text-secondary-foreground" />}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Step 2 — form */}
        <AnimatePresence mode="wait">
          {type && (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Card className="p-6 md:p-8 rounded-2xl border-2 border-primary/15 shadow-2xl bg-card/95 backdrop-blur-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
                <div className="mb-6 flex items-center gap-3 pb-4 border-b">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold shadow-md">2</div>
                  <div>
                    <h4 className="font-serif font-bold text-lg text-foreground">আপনার তথ্য দিন</h4>
                    <p className="text-xs text-muted-foreground">{type === "solo" ? "একা কোরবানী" : "ভাগে কোরবানী"} বুকিং ফর্ম</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="qb-name">নাম <span className="text-destructive">*</span></Label>
                    <Input id="qb-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার পূর্ণ নাম" maxLength={100} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="qb-mobile">মোবাইল নম্বর <span className="text-destructive">*</span></Label>
                    <Input id="qb-mobile" type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="01XXXXXXXXX" maxLength={20} />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="qb-address">ঠিকানা <span className="text-destructive">*</span></Label>
                    <Textarea id="qb-address" value={address} onChange={(e) => setAddress(e.target.value)} rows={2} placeholder="আপনার সম্পূর্ণ ঠিকানা" maxLength={500} />
                  </div>
                </div>

                {type === "shared" && (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
                    className="mt-6 pt-6 border-t space-y-5"
                  >
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label>প্রতি ভাগের ক্রয় মূল্য</Label>
                        <Select value={String(pricePerShare)} onValueChange={(v) => setPricePerShare(Number(v))}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {SHARE_PRICES.map((p) => (
                              <SelectItem key={p} value={String(p)}>৳ {formatBn(p)} টাকা</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>ভাগের পরিমাণ</Label>
                        <Select value={String(shareCount)} onValueChange={(v) => setShareCount(Number(v))}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {SHARE_COUNTS.map((c) => (
                              <SelectItem key={c} value={String(c)}>{formatBn(c)} ভাগ</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <motion.div
                      key={totalShared}
                      initial={{ scale: 0.95, opacity: 0.7 }} animate={{ scale: 1, opacity: 1 }}
                      className="rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground p-6 text-center shadow-xl shadow-primary/20 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--secondary)/0.3),transparent_60%)]" />
                      <p className="relative text-xs uppercase tracking-[0.25em] text-secondary mb-1 font-semibold">মোট আনুমানিক মূল্য</p>
                      <p className="relative text-sm text-primary-foreground/70 mb-2">
                        ৳{formatBn(pricePerShare)} × {formatBn(shareCount)} ভাগ
                      </p>
                      <p className="relative text-3xl md:text-5xl font-bold font-serif text-secondary">
                        ৳ {formatBn(totalShared)} <span className="text-base font-normal text-primary-foreground/80">টাকা</span>
                      </p>
                    </motion.div>
                  </motion.div>
                )}

                {type === "solo" && (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
                    className="mt-6 pt-6 border-t space-y-5"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="qb-budget">আনুমানিক বাজেট</Label>
                      <Input id="qb-budget" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="যেমন: ৮০,০০০ টাকা" maxLength={100} />
                    </div>

                    <div className="space-y-3">
                      <Label>প্রসেসিং অপশন</Label>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {[
                          { id: "self" as const, icon: "✅", title: "গরু নিজ দায়িত্বে প্রসেস করবো" },
                          { id: "service" as const, icon: "🔪", title: "প্রসেসিং সার্ভিস নিবো" },
                        ].map((p) => {
                          const sel = processingOption === p.id;
                          return (
                            <button
                              type="button" key={p.id}
                              onClick={() => setProcessingOption(p.id)}
                              className={cn(
                                "text-left rounded-xl border-2 p-4 transition-all flex items-center gap-3",
                                sel ? "border-secondary bg-secondary/5 shadow-md" : "border-border hover:border-secondary/40"
                              )}
                            >
                              <span className="text-2xl">{p.icon}</span>
                              <span className="text-sm font-medium flex-1">{p.title}</span>
                              <div className={cn(
                                "h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0",
                                sel ? "border-secondary bg-secondary" : "border-muted-foreground/30"
                              )}>
                                {sel && <div className="h-2 w-2 rounded-full bg-secondary-foreground" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                <div className="mt-6 space-y-2">
                  <Label htmlFor="qb-note">নোট (ঐচ্ছিক)</Label>
                  <Textarea id="qb-note" value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="অতিরিক্ত কোনো বার্তা..." maxLength={1000} />
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={submitting}
                  size="lg"
                  className="w-full mt-6 h-13 py-6 text-base font-semibold bg-gradient-to-r from-primary to-primary/85 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-xl shadow-primary/25"
                >
                  {submitting ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> জমা হচ্ছে...</>
                  ) : (
                    <>বুকিং নিশ্চিত করুন <ArrowRight className="h-4 w-4" /></>
                  )}
                </Button>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default QurbaniBookingSection;
