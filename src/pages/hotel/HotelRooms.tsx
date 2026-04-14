import { Link } from "react-router-dom";
import { rooms } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const HotelRooms = () => (
  <div className="min-h-screen pt-20 pb-16">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-serif mb-3">Our Rooms</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">Choose from our range of premium rooms designed for ultimate comfort.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {rooms.map((room) => (
          <Card key={room.id} className="overflow-hidden hover:shadow-xl transition-all group">
            <div className="overflow-hidden">
              <img src={room.image} alt={room.name} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium bg-secondary/20 text-secondary-foreground px-2 py-1 rounded-full uppercase">{room.type}</span>
                <span className="text-sm text-muted-foreground">{room.size} • Up to {room.capacity} guests</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{room.name}</h3>
              <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{room.description}</p>
              <p className="text-sm text-muted-foreground mb-4">{room.amenities.slice(0, 5).join(" • ")}</p>
              <div className="flex items-center justify-between">
                <span className="text-secondary font-bold text-xl">৳{room.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/night</span></span>
                <Button asChild><Link to={`/hotel/${room.id}`}>View Details</Link></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

export default HotelRooms;
