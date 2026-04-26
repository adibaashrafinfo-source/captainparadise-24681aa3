import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Users, User, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

type BookingType = "solo" | "shared" | null;

const SHARE_PRICES = [15000, 20000, 25000];
const SHARE_COUNTS = [1, 2, 3];

const formatBn = (n: number) => n.toLocaleString("bn-BD");

const QurbaniBookingSection = () => {
  const [type, setType] = useState<BookingType>(null);
  const [submitting, setSubmitting] = useState(false);

  // common
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  // shared
  const [pricePerShare, setPricePerShare] = useState<number>(20000);
  const [shareCount, setShareCount] = useState<number>(1);

  // solo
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
        name: name.trim(),
        mobile: mobile.trim(),
        address: address.trim(),
        type,
        note: note.trim() || null,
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
    <section className="py-16 px-4 bg-gradient-to-b from-primary/5 via-background to-secondary/5 relative overflow-hidden">
      {/* decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto max-w-5xl relative">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/15 text-secondary-foreground border border-secondary/30 text-xs font-medium mb-4">
            <Sparkles className="h-3.5 w-3.5" /> Qurbani 1446 / 2026
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-primary mb-3">
            কোরবানী বুকিং করুন
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
            আপনার পছন্দমতো কোরবানীর ব্যবস্থা করুন সহজেই
          </p>
        </motion.div>

        {/* Step 1 — option cards */}
        <div className="grid md:grid-cols-2 gap-5 mb-8">
          {[
            { id: "solo" as const, icon: "🐄", title: "একা কোরবানী দিতে চাই", desc: "সম্পূর্ণ একটি গরু আপনার নামে", Icon: User },
            { id: "shared" as const, icon: "👥", title: "ভাগে কোরবানী দিতে চাই", desc: "৭ ভাগের মধ্যে আপনার অংশ নিন", Icon: Users },
          ].map((opt) => {
            const active = type === opt.id;
            return (
              <motion.button
                key={opt.id}
                onClick={() => setType(opt.id)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "group relative text-left rounded-2xl border-2 bg-card p-6 md:p-7 transition-all duration-300",
                  active
                    ? "border-primary shadow-[0_0_0_4px_hsl(var(--primary)/0.15),0_20px_40px_-15px_hsl(var(--primary)/0.4)]"
                    : "border-border hover:border-primary/50 shadow-sm hover:shadow-md"
                )}
              >
                {active && (
                  <motion.div
                    layoutId="active-glow"
                    className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 -z-10"
                  />
                )}
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-xl text-3xl transition-colors",
                    active ? "bg-primary/15" : "bg-muted"
                  )}>
                    {opt.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold font-serif text-foreground mb-1">{opt.title}</h3>
                    <p className="text-sm text-muted-foreground">{opt.desc}</p>
                  </div>
                  <div className={cn(
                    "h-6 w-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors",
                    active ? "border-primary bg-primary" : "border-muted-foreground/30"
                  )}>
                    {active && <CheckCircle2 className="h-4 w-4 text-primary-foreground" />}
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
              <Card className="p-6 md:p-8 rounded-2xl border-2 border-primary/15 shadow-xl bg-card/95 backdrop-blur">
                <div className="mb-6 flex items-center gap-3 pb-4 border-b">
                  <div className="h-9 w-9 rounded-lg bg-primary/15 flex items-center justify-center text-primary font-bold text-sm">2</div>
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

                {/* Shared */}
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
                      className="rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 p-5 text-center"
                    >
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">মোট আনুমানিক মূল্য</p>
                      <p className="text-sm text-muted-foreground mb-2">
                        ৳{formatBn(pricePerShare)} × {formatBn(shareCount)} ভাগ
                      </p>
                      <p className="text-3xl md:text-4xl font-bold font-serif text-primary">
                        ৳ {formatBn(totalShared)} <span className="text-base font-normal">টাকা</span>
                      </p>
                    </motion.div>
                  </motion.div>
                )}

                {/* Solo */}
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
                                sel ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-primary/40"
                              )}
                            >
                              <span className="text-2xl">{p.icon}</span>
                              <span className="text-sm font-medium flex-1">{p.title}</span>
                              <div className={cn(
                                "h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0",
                                sel ? "border-primary bg-primary" : "border-muted-foreground/30"
                              )}>
                                {sel && <div className="h-2 w-2 rounded-full bg-primary-foreground" />}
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
                  className="w-full mt-6 h-12 text-base font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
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
