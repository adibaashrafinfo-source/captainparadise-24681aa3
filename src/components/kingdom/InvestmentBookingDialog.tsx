import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2, ShieldCheck, Coins } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PRICE_PER_SHARE = 300000;

const InvestmentBookingDialog = ({ open, onOpenChange }: Props) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [shareCount, setShareCount] = useState(1);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) {
      setName(""); setPhone(""); setEmail(""); setShareCount(1); setNote("");
    }
  }, [open]);

  const total = PRICE_PER_SHARE * shareCount;

  const handleSubmit = async () => {
    if (!name.trim() || name.length > 100) return toast.error("সঠিক নাম লিখুন");
    if (!/^[0-9+\-\s()]{6,20}$/.test(phone)) return toast.error("সঠিক ফোন নম্বর লিখুন");
    if (email && email.length > 255) return toast.error("ইমেইল অনেক বড়");
    if (shareCount < 1 || shareCount > 100) return toast.error("শেয়ার সংখ্যা ১-১০০ এর মধ্যে দিন");
    if (note.length > 1000) return toast.error("নোট অনেক বড়");

    setSubmitting(true);
    try {
      const { error } = await supabase.from("investment_bookings").insert({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || null,
        share_count: shareCount,
        total_amount: total,
        note: note.trim() || null,
      });
      if (error) throw error;
      toast.success("আপনার বিনিয়োগ অনুরোধ গ্রহণ করা হয়েছে! আমরা শীঘ্রই যোগাযোগ করবো।", { duration: 5000 });
      onOpenChange(false);
    } catch (e: any) {
      toast.error(e.message || "জমা দিতে সমস্যা হয়েছে");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl flex items-center gap-2">
            <Coins className="h-5 w-5 text-secondary" />
            Kingdom বিনিয়োগ বুকিং
          </DialogTitle>
          <DialogDescription>
            আপনার তথ্য দিন — আমাদের টিম শীঘ্রই যোগাযোগ করবে।
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="inv-name">নাম <span className="text-destructive">*</span></Label>
            <Input id="inv-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="পূর্ণ নাম" maxLength={100} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="inv-phone">ফোন <span className="text-destructive">*</span></Label>
              <Input id="inv-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" maxLength={20} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inv-email">ইমেইল</Label>
              <Input id="inv-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="optional" maxLength={255} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="inv-shares">শেয়ার সংখ্যা <span className="text-destructive">*</span></Label>
            <Input
              id="inv-shares" type="number" min={1} max={100}
              value={shareCount}
              onChange={(e) => setShareCount(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
            />
            <p className="text-xs text-muted-foreground">প্রতি শেয়ার ৳{PRICE_PER_SHARE.toLocaleString()}</p>
          </div>
          <div className="rounded-xl bg-primary text-primary-foreground p-4 text-center">
            <p className="text-xs uppercase tracking-wider text-secondary mb-1">মোট বিনিয়োগ</p>
            <p className="text-3xl font-bold font-serif text-secondary">৳ {total.toLocaleString()}</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="inv-note">নোট (ঐচ্ছিক)</Label>
            <Textarea id="inv-note" value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={1000} placeholder="অতিরিক্ত কোনো বার্তা..." />
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-secondary" />
            আপনার তথ্য সুরক্ষিত থাকবে।
          </div>

          <Button onClick={handleSubmit} disabled={submitting} size="lg" className="w-full">
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "বিনিয়োগ অনুরোধ জমা দিন"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InvestmentBookingDialog;
