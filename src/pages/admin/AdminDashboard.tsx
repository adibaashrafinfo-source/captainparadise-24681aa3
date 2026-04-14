import { useState } from "react";
import { useBookings } from "@/contexts/BookingContext";
import { rooms, resortPackages, agroProducts } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Hotel, Trees, ShoppingBag, ClipboardList, Plus, Edit, Eye } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
};

const AdminDashboard = () => {
  const { bookings, orders, updateBookingStatus, updateOrderStatus } = useBookings();
  const hotelBookings = bookings.filter((b) => b.type === "hotel");
  const resortBookings = bookings.filter((b) => b.type === "resort");

  const [roomForm, setRoomForm] = useState({ name: "", type: "single", price: "", size: "", capacity: "1", description: "", amenities: "", image: "" });
  const [pkgForm, setPkgForm] = useState({ name: "", type: "day", price: "", duration: "", maxGuests: "10", description: "", includes: "", image: "" });
  const [prodForm, setProdForm] = useState({ name: "", category: "cow", price: "", weight: "", age: "", breed: "", health: "", description: "", image: "" });

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-serif">Admin Dashboard</h1>
            <p className="text-muted-foreground">ক্যাটাগরি অনুযায়ী ডাটা ম্যানেজ করুন</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: "Hotel Rooms", value: rooms.length, icon: Hotel, color: "bg-blue-500/10" },
            { label: "Resort Packages", value: resortPackages.length, icon: Trees, color: "bg-green-500/10" },
            { label: "Agro Products", value: agroProducts.length, icon: ShoppingBag, color: "bg-orange-500/10" },
            { label: "Bookings", value: bookings.length, icon: ClipboardList, color: "bg-purple-500/10" },
            { label: "Agro Orders", value: orders.length, icon: ShoppingBag, color: "bg-pink-500/10" },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`h-10 w-10 rounded-lg ${s.color} flex items-center justify-center`}>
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
          <TabsList className="flex-wrap mb-6 h-auto gap-1">
            <TabsTrigger value="hotel-bookings">Hotel Bookings</TabsTrigger>
            <TabsTrigger value="resort-bookings">Resort Bookings</TabsTrigger>
            <TabsTrigger value="agro-orders">Agro Orders</TabsTrigger>
            <TabsTrigger value="rooms">Manage Rooms</TabsTrigger>
            <TabsTrigger value="packages">Manage Packages</TabsTrigger>
            <TabsTrigger value="products">Manage Products</TabsTrigger>
          </TabsList>

          {/* Hotel Bookings */}
          <TabsContent value="hotel-bookings">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Hotel Bookings ({hotelBookings.length})</h3>
            </div>
            {hotelBookings.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো হোটেল বুকিং নেই। গ্রাহকরা বুকিং করলে এখানে দেখাবে।</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {hotelBookings.map((b) => (
                  <Card key={b.id}>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold">{b.itemName}</p>
                            <Badge className={statusColors[b.status]}>{b.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">👤 {b.guestName} • 📞 {b.phone}</p>
                          <p className="text-sm text-muted-foreground">📅 {b.checkIn} → {b.checkOut} • 👥 {b.guests} guest(s)</p>
                          {b.email && <p className="text-sm text-muted-foreground">✉️ {b.email}</p>}
                          <p className="text-sm font-bold text-secondary mt-1">৳{b.totalPrice.toLocaleString()}</p>
                        </div>
                        <Select value={b.status} onValueChange={(v) => { updateBookingStatus(b.id, v as any); toast.success("Status updated"); }}>
                          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Resort Bookings */}
          <TabsContent value="resort-bookings">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Resort Bookings ({resortBookings.length})</h3>
            </div>
            {resortBookings.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো রিসোর্ট বুকিং নেই।</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {resortBookings.map((b) => (
                  <Card key={b.id}>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold">{b.itemName}</p>
                            <Badge className={statusColors[b.status]}>{b.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">👤 {b.guestName} • 📞 {b.phone} • 📅 {b.checkIn} • 👥 {b.guests}</p>
                          <p className="text-sm font-bold text-secondary mt-1">৳{b.totalPrice.toLocaleString()}</p>
                        </div>
                        <Select value={b.status} onValueChange={(v) => { updateBookingStatus(b.id, v as any); toast.success("Status updated"); }}>
                          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Agro Orders */}
          <TabsContent value="agro-orders">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Agro E-commerce Orders ({orders.length})</h3>
            </div>
            {orders.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো অর্ডার নেই। গ্রাহকরা অনলাইনে অর্ডার করলে এখানে দেখাবে।</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <Card key={o.id}>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold">{o.id}</p>
                            <Badge className={statusColors[o.status]}>{o.status}</Badge>
                            <Badge variant="outline">{o.paymentMethod.toUpperCase()}</Badge>
                            <Badge variant="outline">{o.deliveryOption === "delivery" ? "🚚 Delivery" : "🏪 Pickup"}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">👤 {o.customerName} • 📞 {o.phone}</p>
                          {o.address && <p className="text-sm text-muted-foreground">📍 {o.address}</p>}
                          <div className="mt-2 space-y-1">
                            {o.items.map((i) => (
                              <p key={i.product.id} className="text-sm">• {i.product.name} × {i.quantity} = ৳{(i.product.price * i.quantity).toLocaleString()}</p>
                            ))}
                          </div>
                          <p className="text-sm font-bold text-secondary mt-2">মোট: ৳{o.totalPrice.toLocaleString()}</p>
                        </div>
                        <Select value={o.status} onValueChange={(v) => { updateOrderStatus(o.id, v as any); toast.success("Status updated"); }}>
                          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="processing">Processing</SelectItem>
                            <SelectItem value="shipped">Shipped</SelectItem>
                            <SelectItem value="delivered">Delivered</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Manage Rooms */}
          <TabsContent value="rooms">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Hotel Rooms ({rooms.length})</h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90"><Plus className="h-4 w-4 mr-2" /> Add Room</Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                  <DialogHeader><DialogTitle>Add New Room</DialogTitle></DialogHeader>
                  <div className="space-y-3">
                    <Input placeholder="Room Name" value={roomForm.name} onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })} />
                    <Select value={roomForm.type} onValueChange={(v) => setRoomForm({ ...roomForm, type: v })}>
                      <SelectTrigger><SelectValue placeholder="Room Type" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single">Single</SelectItem>
                        <SelectItem value="deluxe">Deluxe</SelectItem>
                        <SelectItem value="suite">Suite</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input placeholder="Price per night (৳)" type="number" value={roomForm.price} onChange={(e) => setRoomForm({ ...roomForm, price: e.target.value })} />
                    <Input placeholder="Room Size (e.g. 350 sq ft)" value={roomForm.size} onChange={(e) => setRoomForm({ ...roomForm, size: e.target.value })} />
                    <Input placeholder="Capacity" type="number" value={roomForm.capacity} onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })} />
                    <Textarea placeholder="Description" value={roomForm.description} onChange={(e) => setRoomForm({ ...roomForm, description: e.target.value })} />
                    <Input placeholder="Amenities (comma-separated)" value={roomForm.amenities} onChange={(e) => setRoomForm({ ...roomForm, amenities: e.target.value })} />
                    <Input placeholder="Image URL" value={roomForm.image} onChange={(e) => setRoomForm({ ...roomForm, image: e.target.value })} />
                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => toast.success("Room added! (Demo mode — will save to database when backend is connected)")}>
                      Save Room
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <div className="space-y-3">
              {rooms.map((r) => (
                <Card key={r.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img src={r.image} alt={r.name} className="h-16 w-24 object-cover rounded-md" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{r.name}</p>
                        <Badge variant="outline" className="uppercase text-xs">{r.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{r.size} • {r.capacity} guests • {r.amenities.length} amenities</p>
                    </div>
                    <span className="text-secondary font-bold text-lg">৳{r.price.toLocaleString()}</span>
                    <Button variant="outline" size="icon"><Edit className="h-4 w-4" /></Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Manage Packages */}
          <TabsContent value="packages">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Resort Packages ({resortPackages.length})</h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90"><Plus className="h-4 w-4 mr-2" /> Add Package</Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                  <DialogHeader><DialogTitle>Add New Package</DialogTitle></DialogHeader>
                  <div className="space-y-3">
                    <Input placeholder="Package Name" value={pkgForm.name} onChange={(e) => setPkgForm({ ...pkgForm, name: e.target.value })} />
                    <Select value={pkgForm.type} onValueChange={(v) => setPkgForm({ ...pkgForm, type: v })}>
                      <SelectTrigger><SelectValue placeholder="Package Type" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="day">Day Package</SelectItem>
                        <SelectItem value="night">Night Stay</SelectItem>
                        <SelectItem value="corporate">Corporate</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input placeholder="Price per person (৳)" type="number" value={pkgForm.price} onChange={(e) => setPkgForm({ ...pkgForm, price: e.target.value })} />
                    <Input placeholder="Duration (e.g. Full Day 9AM-6PM)" value={pkgForm.duration} onChange={(e) => setPkgForm({ ...pkgForm, duration: e.target.value })} />
                    <Input placeholder="Max Guests" type="number" value={pkgForm.maxGuests} onChange={(e) => setPkgForm({ ...pkgForm, maxGuests: e.target.value })} />
                    <Textarea placeholder="Description" value={pkgForm.description} onChange={(e) => setPkgForm({ ...pkgForm, description: e.target.value })} />
                    <Input placeholder="Includes (comma-separated)" value={pkgForm.includes} onChange={(e) => setPkgForm({ ...pkgForm, includes: e.target.value })} />
                    <Input placeholder="Image URL" value={pkgForm.image} onChange={(e) => setPkgForm({ ...pkgForm, image: e.target.value })} />
                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => toast.success("Package added! (Demo mode)")}>
                      Save Package
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <div className="space-y-3">
              {resortPackages.map((p) => (
                <Card key={p.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img src={p.image} alt={p.name} className="h-16 w-24 object-cover rounded-md" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{p.name}</p>
                        <Badge variant="outline" className="uppercase text-xs">{p.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{p.duration} • Up to {p.maxGuests} guests</p>
                    </div>
                    <span className="text-secondary font-bold text-lg">৳{p.price.toLocaleString()}</span>
                    <Button variant="outline" size="icon"><Edit className="h-4 w-4" /></Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Manage Products */}
          <TabsContent value="products">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Agro Products ({agroProducts.length})</h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90"><Plus className="h-4 w-4 mr-2" /> Add Product</Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                  <DialogHeader><DialogTitle>Add New Product</DialogTitle></DialogHeader>
                  <div className="space-y-3">
                    <Input placeholder="Product Name" value={prodForm.name} onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })} />
                    <Select value={prodForm.category} onValueChange={(v) => setProdForm({ ...prodForm, category: v })}>
                      <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cow">🐄 Cow</SelectItem>
                        <SelectItem value="goat">🐐 Goat</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input placeholder="Price (৳)" type="number" value={prodForm.price} onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })} />
                    <Input placeholder="Breed" value={prodForm.breed} onChange={(e) => setProdForm({ ...prodForm, breed: e.target.value })} />
                    <Input placeholder="Weight (e.g. 280 kg)" value={prodForm.weight} onChange={(e) => setProdForm({ ...prodForm, weight: e.target.value })} />
                    <Input placeholder="Age (e.g. 3 years)" value={prodForm.age} onChange={(e) => setProdForm({ ...prodForm, age: e.target.value })} />
                    <Input placeholder="Health Status" value={prodForm.health} onChange={(e) => setProdForm({ ...prodForm, health: e.target.value })} />
                    <Textarea placeholder="Description" value={prodForm.description} onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })} />
                    <Input placeholder="Image URL" value={prodForm.image} onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })} />
                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => toast.success("Product added! (Demo mode — ই-কমার্স সিস্টেমে সেভ হবে ব্যাকএন্ড কানেক্ট করলে)")}>
                      Save Product
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <div className="space-y-3">
              {agroProducts.map((p) => (
                <Card key={p.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img src={p.image} alt={p.name} className="h-16 w-24 object-cover rounded-md" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{p.name}</p>
                        <Badge variant="outline" className="uppercase text-xs">{p.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{p.breed} • {p.weight} • {p.age} • {p.health}</p>
                    </div>
                    <span className="text-secondary font-bold text-lg">৳{p.price.toLocaleString()}</span>
                    <Button variant="outline" size="icon"><Edit className="h-4 w-4" /></Button>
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
