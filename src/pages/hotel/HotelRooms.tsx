import { Link } from "react-router-dom";
import { rooms } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import heroHotel from "@/assets/hero-hotel.jpg";

const HotelRooms = () => (
  <div className="min-h-screen pt-16">
    {/* Hero */}
    <section className="relative h-72 flex items-center justify-center">
      <img src={heroHotel} alt="Hotel" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-primary/60" />
      <div className="relative z-10 text-center text-primary-foreground">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-2">Premium Hotel Rooms</h1>
        <p className="text-lg text-primary-foreground/80">Choose from our range of luxury rooms</p>
      </div>
    </section>

    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {rooms.map((room) => (
          <Card key={room.id} className="overflow-hidden hover:shadow-xl transition-all group">
            <div className="overflow-hidden relative">
              <img src={room.image} alt={room.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
              <span className="absolute top-3 left-3 text-xs font-bold bg-secondary text-secondary-foreground px-3 py-1 rounded-full uppercase">{room.type}</span>
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">{room.name}</h3>
              <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{room.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {room.amenities.slice(0, 5).map((a) => (
                  <span key={a} className="text-xs bg-muted px-2 py-1 rounded-md">{a}</span>
                ))}
                {room.amenities.length > 5 && <span className="text-xs bg-muted px-2 py-1 rounded-md">+{room.amenities.length - 5}</span>}
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                <span>📐 {room.size}</span>
                <span>👥 {room.capacity} guests</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-secondary font-bold text-xl">৳{room.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/night</span></span>
                <Button asChild><Link to={`/hotel/${room.id}`}>View & Book</Link></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Facilities */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold font-serif text-center mb-10">Hotel Facilities</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "🍽️", name: "Restaurant", desc: "Multi-cuisine dining with local and international flavors" },
            { icon: "🅿️", name: "Free Parking", desc: "Secure parking for all guests" },
            { icon: "🛡️", name: "24/7 Security", desc: "CCTV surveillance and security guards" },
            { icon: "🧹", name: "Housekeeping", desc: "Daily room cleaning and laundry" },
            { icon: "📶", name: "High-Speed WiFi", desc: "Complimentary fiber internet" },
            { icon: "🏋️", name: "Fitness Center", desc: "Fully equipped gym facility" },
            { icon: "🛎️", name: "Front Desk 24/7", desc: "Round-the-clock assistance" },
            { icon: "🚐", name: "Airport Shuttle", desc: "Transport from Dhaka airport available" },
          ].map((f) => (
            <div key={f.name} className="text-center p-5 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow border">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h4 className="font-semibold text-sm mb-1">{f.name}</h4>
              <p className="text-xs text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

export default HotelRooms;
