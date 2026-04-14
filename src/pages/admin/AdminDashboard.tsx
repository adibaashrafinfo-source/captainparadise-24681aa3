import { useState } from "react";
import { useBookings } from "@/contexts/BookingContext";
import { rooms, resortPackages, agroProducts } from "@/data/mockData";
import { Room, ResortPackage, AgroProduct } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Hotel, Trees, ShoppingBag, ClipboardList, Users } from "lucide-react";

const AdminDashboard = () => {
  const { bookings, orders, updateBookingStatus, updateOrderStatus } = useBookings();

  const hotelBookings = bookings.filter((b) => b.type === "hotel");
  const resortBookings = bookings.filter((b) => b.type === "resort");

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
    processing: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold font-serif mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground mb-8">Manage your hotel, resort, agro products, and orders.</p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Hotel Rooms", value: rooms.length, icon: Hotel },
            { label: "Resort Packages", value: resortPackages.length, icon: Trees },
            { label: "Agro Products", value: agroProducts.length, icon: ShoppingBag },
            { label: "Total Orders", value: bookings.length + orders.length, icon: ClipboardList },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <s.icon className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="hotel-bookings">
          <TabsList className="flex-wrap mb-6">
            <TabsTrigger value="hotel-bookings">Hotel Bookings</TabsTrigger>
            <TabsTrigger value="resort-bookings">Resort Bookings</TabsTrigger>
            <TabsTrigger value="agro-orders">Agro Orders</TabsTrigger>
            <TabsTrigger value="rooms">Manage Rooms</TabsTrigger>
            <TabsTrigger value="packages">Manage Packages</TabsTrigger>
            <TabsTrigger value="products">Manage Products</TabsTrigger>
          </TabsList>

          {/* Hotel Bookings */}
          <TabsContent value="hotel-bookings">
            <h3 className="text-xl font-semibold mb-4">Hotel Bookings ({hotelBookings.length})</h3>
            {hotelBookings.length === 0 ? <p className="text-muted-foreground">No hotel bookings yet.</p> : (
              <div className="space-y-3">
                {hotelBookings.map((b) => (
                  <Card key={b.id}>
                    <CardContent className="p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{b.itemName}</p>
                        <p className="text-sm text-muted-foreground">{b.guestName} • {b.phone} • {b.checkIn} to {b.checkOut} • {b.guests} guest(s)</p>
                        <p className="text-sm font-medium text-secondary">৳{b.totalPrice.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={statusColors[b.status]}>{b.status}</Badge>
                        <select className="text-sm border rounded px-2 py-1" value={b.status} onChange={(e) => { updateBookingStatus(b.id, e.target.value as any); toast.success("Status updated"); }}>
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Resort Bookings */}
          <TabsContent value="resort-bookings">
            <h3 className="text-xl font-semibold mb-4">Resort Bookings ({resortBookings.length})</h3>
            {resortBookings.length === 0 ? <p className="text-muted-foreground">No resort bookings yet.</p> : (
              <div className="space-y-3">
                {resortBookings.map((b) => (
                  <Card key={b.id}>
                    <CardContent className="p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{b.itemName}</p>
                        <p className="text-sm text-muted-foreground">{b.guestName} • {b.phone} • {b.checkIn} • {b.guests} guest(s)</p>
                        <p className="text-sm font-medium text-secondary">৳{b.totalPrice.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={statusColors[b.status]}>{b.status}</Badge>
                        <select className="text-sm border rounded px-2 py-1" value={b.status} onChange={(e) => { updateBookingStatus(b.id, e.target.value as any); toast.success("Status updated"); }}>
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Agro Orders */}
          <TabsContent value="agro-orders">
            <h3 className="text-xl font-semibold mb-4">Agro Orders ({orders.length})</h3>
            {orders.length === 0 ? <p className="text-muted-foreground">No agro orders yet.</p> : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <Card key={o.id}>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold">{o.id}</p>
                          <p className="text-sm text-muted-foreground">{o.customerName} • {o.phone} • {o.paymentMethod.toUpperCase()}</p>
                          <p className="text-sm text-muted-foreground">{o.items.map((i) => `${i.product.name} ×${i.quantity}`).join(", ")}</p>
                          <p className="text-sm font-medium text-secondary">৳{o.totalPrice.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={statusColors[o.status]}>{o.status}</Badge>
                          <select className="text-sm border rounded px-2 py-1" value={o.status} onChange={(e) => { updateOrderStatus(o.id, e.target.value as any); toast.success("Status updated"); }}>
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Manage Rooms */}
          <TabsContent value="rooms">
            <h3 className="text-xl font-semibold mb-4">Hotel Rooms ({rooms.length})</h3>
            <div className="space-y-3">
              {rooms.map((r) => (
                <Card key={r.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img src={r.image} alt={r.name} className="h-16 w-24 object-cover rounded-md" />
                    <div className="flex-1">
                      <p className="font-semibold">{r.name}</p>
                      <p className="text-sm text-muted-foreground">{r.type} • {r.size} • {r.capacity} guests</p>
                    </div>
                    <span className="text-secondary font-bold">৳{r.price.toLocaleString()}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Manage Packages */}
          <TabsContent value="packages">
            <h3 className="text-xl font-semibold mb-4">Resort Packages ({resortPackages.length})</h3>
            <div className="space-y-3">
              {resortPackages.map((p) => (
                <Card key={p.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img src={p.image} alt={p.name} className="h-16 w-24 object-cover rounded-md" />
                    <div className="flex-1">
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{p.type} • {p.duration} • Up to {p.maxGuests}</p>
                    </div>
                    <span className="text-secondary font-bold">৳{p.price.toLocaleString()}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Manage Products */}
          <TabsContent value="products">
            <h3 className="text-xl font-semibold mb-4">Agro Products ({agroProducts.length})</h3>
            <div className="space-y-3">
              {agroProducts.map((p) => (
                <Card key={p.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img src={p.image} alt={p.name} className="h-16 w-24 object-cover rounded-md" />
                    <div className="flex-1">
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{p.category} • {p.breed} • {p.weight} • {p.age}</p>
                    </div>
                    <span className="text-secondary font-bold">৳{p.price.toLocaleString()}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
