import { useParams, Link, useNavigate } from "react-router-dom";
import { rooms } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { CalendarIcon, ArrowLeft, Wifi, Wind, Tv, Coffee, Bath } from "lucide-react";
import { cn } from "@/lib/utils";
import { useBookings } from "@/contexts/BookingContext";
import { toast } from "sonner";

const amenityIcons: Record<string, any> = { WiFi: Wifi, AC: Wind, TV: Tv, "Room Service": Coffee, "Hot Water": Bath };

const RoomDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addBooking } = useBookings();
  const room = rooms.find((r) => r.id === id);
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedImg, setSelectedImg] = useState(0);

  if (!room) return <div className="pt-24 text-center">Room not found. <Link to="/hotel" className="text-secondary underline">Back to rooms</Link></div>;

  const nights = checkIn && checkOut ? Math.max(1, Math.ceil((checkOut.getTime() - checkIn.getTime()) / 86400000)) : 0;
  const total = nights * room.price;

  const handleBook = () => {
    if (!checkIn || !checkOut || !name || !phone) {
      toast.error("Please fill all required fields");
      return;
    }
    addBooking({
      id: `BK-${Date.now()}`,
      type: "hotel",
      itemId: room.id,
      itemName: room.name,
      guestName: name,
      phone,
      email,
      checkIn: format(checkIn, "yyyy-MM-dd"),
      checkOut: format(checkOut, "yyyy-MM-dd"),
      guests,
      totalPrice: total,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    });
    toast.success("Booking confirmed!");
    navigate("/hotel");
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <img src={room.images[selectedImg]} alt={room.name} className="w-full h-80 md:h-96 object-cover rounded-lg mb-4" />
            <div className="flex gap-2 overflow-x-auto">
              {room.images.map((img, i) => (
                <img key={i} src={img} onClick={() => setSelectedImg(i)} className={cn("h-20 w-28 object-cover rounded-md cursor-pointer border-2", i === selectedImg ? "border-secondary" : "border-transparent")} alt="" />
              ))}
            </div>

            <h1 className="text-3xl font-bold font-serif mt-6 mb-2">{room.name}</h1>
            <p className="text-muted-foreground mb-6">{room.description}</p>

            <h3 className="font-semibold text-lg mb-3">Amenities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {room.amenities.map((a) => {
                const Icon = amenityIcons[a];
                return (
                  <div key={a} className="flex items-center gap-2 text-sm bg-muted p-2 rounded-md">
                    {Icon ? <Icon className="h-4 w-4 text-secondary" /> : <span className="text-secondary">✓</span>}
                    {a}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-4 text-sm text-muted-foreground">
              <span>🛏 Capacity: {room.capacity} guests</span>
              <span>📐 Size: {room.size}</span>
            </div>
          </div>

          {/* Booking Card */}
          <Card className="h-fit sticky top-24">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-1">Book This Room</h3>
              <p className="text-2xl font-bold text-secondary mb-4">৳{room.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/night</span></p>

              <div className="space-y-3">
                <Input placeholder="Your Name *" value={name} onChange={(e) => setName(e.target.value)} />
                <Input placeholder="Phone *" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className={cn("w-full justify-start", !checkIn && "text-muted-foreground")}>
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkIn ? format(checkIn, "PPP") : "Check-in Date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={checkIn} onSelect={setCheckIn} disabled={(d) => d < new Date()} className="p-3 pointer-events-auto" /></PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className={cn("w-full justify-start", !checkOut && "text-muted-foreground")}>
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkOut ? format(checkOut, "PPP") : "Check-out Date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={checkOut} onSelect={setCheckOut} disabled={(d) => d < (checkIn || new Date())} className="p-3 pointer-events-auto" /></PopoverContent>
                </Popover>

                <div>
                  <label className="text-sm font-medium">Guests</label>
                  <Input type="number" min={1} max={room.capacity} value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
                </div>

                {nights > 0 && (
                  <div className="bg-muted p-3 rounded-md text-sm">
                    <div className="flex justify-between"><span>{nights} night(s)</span><span>৳{total.toLocaleString()}</span></div>
                    <div className="flex justify-between font-bold mt-1 border-t pt-1"><span>Total</span><span className="text-secondary">৳{total.toLocaleString()}</span></div>
                  </div>
                )}

                <Button onClick={handleBook} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg">
                  Confirm Booking
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;
