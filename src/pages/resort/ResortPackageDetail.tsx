import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, ArrowLeft, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useResortPackages } from "@/hooks/usePublicData";

const ResortPackageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { packages, loading } = useResortPackages();
  const pkg = packages.find((p) => p.id === id);

  const [date, setDate] = useState<Date>();
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (loading) return <div className="min-h-screen flex items-center justify-center pt-16"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (!pkg) return <div className="pt-24 text-center">Package not found. <Link to="/resort" className="text-secondary underline">Back</Link></div>;

  const total = pkg.price * guests;

  const handleBook = async () => {
    if (!date || !name || !phone) { toast.error("Please fill all required fields"); return; }
    setSubmitting(true);
    try {
      const { error } = await supabase.from("bookings").insert({
        type: "resort",
        item_id: pkg.id,
        item_name: pkg.name,
        guest_name: name,
        phone,
        email: email || null,
        check_in: format(date, "yyyy-MM-dd"),
        check_out: format(date, "yyyy-MM-dd"),
        guests,
        total_price: total,
        status: "confirmed",
      });
      if (error) throw error;
      toast.success("Resort booking confirmed!");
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
            <CardContent className="p-6 space-y-3">
              <h3 className="text-xl font-semibold">Book This Package</h3>
              <p className="text-2xl font-bold text-secondary">৳{pkg.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/person</span></p>
              <Input placeholder="Your Name *" value={name} onChange={(e) => setName(e.target.value)} />
              <Input placeholder="Phone *" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start", !date && "text-muted-foreground")}>
                    <CalendarIcon className="mr-2 h-4 w-4" />{date ? format(date, "PPP") : "Select Date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={date} onSelect={setDate} disabled={(d) => d < new Date()} className="p-3 pointer-events-auto" /></PopoverContent>
              </Popover>
              <div>
                <label className="text-sm font-medium">Number of Guests</label>
                <Input type="number" min={1} max={pkg.max_guests} value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
              </div>
              <div className="bg-muted p-3 rounded-md text-sm">
                <div className="flex justify-between"><span>{guests} guest(s) × ৳{pkg.price.toLocaleString()}</span></div>
                <div className="flex justify-between font-bold mt-1 border-t pt-1"><span>Total</span><span className="text-secondary">৳{total.toLocaleString()}</span></div>
              </div>
              <Button onClick={handleBook} disabled={submitting} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg">
                {submitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Booking...</> : "Confirm Booking"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ResortPackageDetail;
