import { useParams, Link, useNavigate } from "react-router-dom";
import { projectInfo } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Phone, CheckCircle, BedDouble, Bath, Home, ParkingSquare, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { usePropertyUnits } from "@/hooks/usePublicData";

const PropertyUnitDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { units, loading } = usePropertyUnits();
  const unit = units.find((u) => u.id === id);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (loading) return <div className="min-h-screen flex items-center justify-center pt-16"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (!unit) return <div className="pt-24 text-center">Unit not found. <Link to="/property" className="text-secondary underline">Back to project</Link></div>;

  const handleInquiry = async () => {
    if (!name || !phone) {
      toast.error("নাম ও ফোন নম্বর আবশ্যক");
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.from("bookings").insert({
        type: "property",
        item_id: unit.id,
        item_name: unit.name,
        guest_name: name,
        phone,
        email: email || null,
        check_in: new Date().toISOString().split("T")[0],
        guests: 1,
        total_price: unit.price,
        status: "pending",
      });
      if (error) throw error;
      toast.success("আপনার আগ্রহ জমা হয়েছে! আমরা শীঘ্রই যোগাযোগ করবো।");
      setName(""); setPhone(""); setEmail(""); setMessage("");
    } catch (err) {
      console.error(err);
      toast.error("জমা দিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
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
            <div className="bg-muted rounded-lg p-4 mb-6">
              {unit.floor_plan ? (
                <img src={unit.floor_plan} alt={`${unit.name} Floor Plan`} className="w-full max-h-[500px] object-contain mx-auto" />
              ) : (
                <div className="w-full h-64 flex items-center justify-center text-muted-foreground">No Floor Plan Available</div>
              )}
            </div>

            <h1 className="text-3xl font-bold font-serif mb-2">{unit.name} — {unit.size}</h1>
            <p className="text-secondary font-bold text-2xl mb-4">
              ৳{(unit.price / 100000).toFixed(0)} Lakh <span className="text-sm font-normal text-muted-foreground">(land share value)</span>
            </p>
            <p className="text-muted-foreground mb-6">{unit.description}</p>

            <h3 className="font-semibold text-lg mb-3">Apartment Specifications</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {[
                { icon: BedDouble, label: `${unit.beds} Bedrooms` },
                { icon: Home, label: `${unit.living} Living Room` },
                { icon: Home, label: `${unit.dining} Dining Area` },
                { icon: Home, label: `${unit.kitchen} Kitchen` },
                { icon: Bath, label: `${unit.toilets} Toilets` },
                { icon: Home, label: `${unit.balconies} Balconies` },
                ...(unit.parking ? [{ icon: ParkingSquare, label: "Car Parking Included" }] : []),
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2 text-sm bg-muted p-3 rounded-md">
                  <s.icon className="h-4 w-4 text-secondary" />
                  {s.label}
                </div>
              ))}
            </div>

            <h3 className="font-semibold text-lg mb-3">Project Highlights</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
              {[
                `${projectInfo.stories}`,
                `${projectInfo.totalApartments} Total Apartments`,
                `${projectInfo.lifts} High-speed Lifts`,
                `${projectInfo.totalParking} Car Parking Spaces`,
                `Land Area: ${projectInfo.landArea}`,
                `Estimated Duration: ${projectInfo.estimatedDuration}`,
              ].map((h) => (
                <div key={h} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-secondary shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <h3 className="font-semibold text-lg mb-3">Payment Summary</h3>
            <div className="bg-muted p-4 rounded-lg text-sm space-y-2 mb-8">
              <div className="flex justify-between"><span>Total Land Share Value</span><span className="font-bold">৳27,00,000</span></div>
              <div className="flex justify-between"><span>Booking Down Payment</span><span className="font-bold text-secondary">৳3,00,000</span></div>
              <div className="flex justify-between border-t pt-2"><span>Balance (before registration)</span><span className="font-bold">৳24,00,000</span></div>
              <div className="flex justify-between"><span>Owner's Association Deposit</span><span className="font-bold">৳50,000</span></div>
            </div>

            <h3 className="font-semibold text-lg mb-3">Registration Package Includes</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {projectInfo.registrationPackage.map((item) => (
                <span key={item} className="text-xs bg-secondary/10 text-secondary-foreground px-3 py-1.5 rounded-full">{item}</span>
              ))}
            </div>
          </div>

          <Card className="h-fit sticky top-24">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-1">Book / Inquire</h3>
              <p className="text-muted-foreground text-sm mb-4">আগ্রহী? ফর্ম পূরণ করুন, আমরা যোগাযোগ করবো।</p>
              <div className="space-y-3">
                <Input placeholder="আপনার নাম *" value={name} onChange={(e) => setName(e.target.value)} />
                <Input placeholder="ফোন নম্বর *" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <Input placeholder="ইমেইল (ঐচ্ছিক)" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Textarea placeholder="আপনার বার্তা (ঐচ্ছিক)" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} />
                <div className="bg-muted p-3 rounded-md text-sm">
                  <div className="flex justify-between font-bold">
                    <span>{unit.name} — {unit.size}</span>
                    <span className="text-secondary">৳{(unit.price / 100000).toFixed(0)} Lakh</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Booking Amount: ৳3,00,000</p>
                </div>
                <Button onClick={handleInquiry} disabled={submitting} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg">
                  {submitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Submitting...</> : "Submit Inquiry"}
                </Button>
                <div className="text-center text-sm text-muted-foreground pt-2">
                  অথবা সরাসরি কল করুন:
                  <div className="flex flex-col gap-1 mt-2">
                    {projectInfo.contactNumbers.map((num) => (
                      <a key={num} href={`tel:${num.replace(/\s/g, "")}`} className="flex items-center justify-center gap-1.5 text-secondary font-medium hover:underline">
                        <Phone className="h-3 w-3" /> {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PropertyUnitDetail;
