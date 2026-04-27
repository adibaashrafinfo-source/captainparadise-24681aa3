import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CalendarIcon, ArrowLeft, Loader2, CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useResortPackages } from "@/hooks/usePublicData";
import { useAuth } from "@/hooks/useAuth";

const ResortPackageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { packages, loading } = useResortPackages();
  const pkg = packages.find((p) => p.id === id);
  const { user } = useAuth();

  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date>();
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<{ code: string; discount_type: "percent" | "flat"; discount_value: number } | null>(null);
  const [promoChecking, setPromoChecking] = useState(false);

  // Prefill from logged-in user / profile
  useEffect(() => {
    if (!user) return;
    setEmail((prev) => prev || user.email || "");
    (async () => {
      const { data } = await supabase
        .from("profiles")
        .select("display_name")
        .eq("user_id", user.id)
        .maybeSingle();
      if (data?.display_name) setName((prev) => prev || data.display_name || "");
    })();
  }, [user]);

  if (loading) return <div className="min-h-screen flex items-center justify-center pt-16"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (!pkg) return <div className="pt-24 text-center">Package not found. <Link to="/resort" className="text-secondary underline">Back</Link></div>;

  const subtotal = pkg.price * guests;
  const discount = promo
    ? promo.discount_type === "percent"
      ? Math.round((subtotal * promo.discount_value) / 100)
      : Math.min(promo.discount_value, subtotal)
    : 0;
  const total = Math.max(0, subtotal - discount);

  const applyPromo = async () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    setPromoChecking(true);
    try {
      const { data, error } = await supabase
        .from("promo_codes")
        .select("code, discount_type, discount_value, active, expires_at, max_uses, used_count")
        .eq("code", code)
        .eq("active", true)
        .maybeSingle();
      if (error) throw error;
      if (!data) { toast.error("ভুল প্রমো কোড"); setPromo(null); return; }
      if (data.expires_at && new Date(data.expires_at) < new Date()) {
        toast.error("এই কোডের মেয়াদ শেষ"); setPromo(null); return;
      }
      if (data.max_uses && data.used_count >= data.max_uses) {
        toast.error("এই কোডের ব্যবহার সীমা শেষ"); setPromo(null); return;
      }
      setPromo({ code: data.code, discount_type: data.discount_type as any, discount_value: Number(data.discount_value) });
      toast.success(`প্রমো কোড প্রয়োগ হয়েছে: ${data.code}`);
    } catch (e: any) {
      toast.error(e.message || "যাচাই ব্যর্থ");
    } finally {
      setPromoChecking(false);
    }
  };

  const handleBook = async () => {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    if (!date) { toast.error("Please pick a date"); return; }
    if (!trimmedName || trimmedName.length > 100) { toast.error("Please enter a valid name"); return; }
    if (!/^[0-9+\-\s()]{6,20}$/.test(trimmedPhone)) { toast.error("Please enter a valid phone number"); return; }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) { toast.error("Please enter a valid email"); return; }
    if (guests < 1 || guests > pkg.max_guests) { toast.error(`Guests must be 1 - ${pkg.max_guests}`); return; }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("bookings").insert({
        type: "resort",
        item_id: pkg.id,
        item_name: pkg.name,
        guest_name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail || null,
        check_in: format(date, "yyyy-MM-dd"),
        check_out: format(date, "yyyy-MM-dd"),
        guests,
        total_price: total,
        status: "confirmed",
        user_id: user?.id ?? null,
        promo_code: promo?.code || null,
      });
      if (error) throw error;
      toast.success("Resort booking confirmed!");
      setOpen(false);
      navigate("/resort");
    } catch (err) {
      console.error(err);
      toast.error("বুকিং দিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Button>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {pkg.image && <img src={pkg.image} alt={pkg.name} className="w-full h-80 object-cover rounded-lg mb-6" />}
            <span className="text-xs font-medium bg-secondary/20 text-secondary-foreground px-2 py-1 rounded-full uppercase">{pkg.type}</span>
            <h1 className="text-3xl font-bold font-serif mt-3 mb-2">{pkg.name}</h1>
            <p className="text-muted-foreground mb-6">{pkg.description}</p>
            <div className="flex gap-4 text-sm text-muted-foreground mb-6">
              <span>⏱ {pkg.duration}</span><span>👥 Up to {pkg.max_guests} guests</span>
            </div>
            <h3 className="font-semibold text-lg mb-3">What's Included</h3>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {(pkg.includes || []).map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm bg-muted p-2 rounded-md">
                  <span className="text-secondary">✓</span> {item}
                </div>
              ))}
            </div>
          </div>

          <Card className="h-fit sticky top-24">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-xl font-semibold">Book This Package</h3>
              <p className="text-3xl font-bold text-secondary">৳{pkg.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/person</span></p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ Instant confirmation</li>
                <li>✓ Up to {pkg.max_guests} guests</li>
                <li>✓ {pkg.duration}</li>
              </ul>
              <Button onClick={() => setOpen(true)} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg">
                <CalendarCheck className="h-5 w-5 mr-2" /> Book Now
              </Button>
              {!user && (
                <p className="text-xs text-muted-foreground text-center">
                  <Link to="/admin/login" className="underline">Sign in</Link> to autofill your details.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Book {pkg.name}</DialogTitle>
            <DialogDescription>
              ৳{pkg.price.toLocaleString()} per person — fill in your details to confirm.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Full Name *</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} maxLength={100} />
            </div>
            <div>
              <Label>Phone *</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={255} />
            </div>
            <div>
              <Label>Check-in Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start", !date && "text-muted-foreground")}>
                    <CalendarIcon className="mr-2 h-4 w-4" />{date ? format(date, "PPP") : "Select Date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} disabled={(d) => d < new Date()} className="p-3 pointer-events-auto" />
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <Label>Number of Guests</Label>
              <Input type="number" min={1} max={pkg.max_guests} value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
            </div>
            <div>
              <Label>Promo Code</Label>
              <div className="flex gap-2">
                <Input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  placeholder="Enter code"
                  maxLength={50}
                />
                <Button type="button" variant="outline" onClick={applyPromo} disabled={promoChecking || !promoInput.trim()}>
                  {promoChecking ? <Loader2 className="h-4 w-4 animate-spin" /> : "Apply"}
                </Button>
              </div>
              {promo && (
                <p className="text-xs text-secondary mt-1">
                  ✓ {promo.code} প্রয়োগ হয়েছে — {promo.discount_type === "percent" ? `${promo.discount_value}% off` : `৳${promo.discount_value} off`}
                </p>
              )}
            </div>
            <div className="bg-muted p-3 rounded-md text-sm space-y-1">
              <div className="flex justify-between"><span>{guests} guest(s) × ৳{pkg.price.toLocaleString()}</span><span>৳{subtotal.toLocaleString()}</span></div>
              {discount > 0 && (
                <div className="flex justify-between text-secondary"><span>Discount ({promo?.code})</span><span>− ৳{discount.toLocaleString()}</span></div>
              )}
              <div className="flex justify-between font-bold border-t pt-1"><span>Total</span><span className="text-secondary">৳{total.toLocaleString()}</span></div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleBook} disabled={submitting} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              {submitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Booking...</> : "Confirm Booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ResortPackageDetail;
