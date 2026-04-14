import { useState } from "react";
import { useBookings } from "@/contexts/BookingContext";
import { propertyUnits as initialUnits, resortPackages as initialPackages, agroProducts as initialProducts, PropertyUnit, ResortPackage, AgroProduct } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Building2, Trees, ShoppingBag, ClipboardList, Plus, Edit, Trash2, Package, Save, Globe } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ImageUpload from "@/components/admin/ImageUpload";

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
  const propertyInquiries = bookings.filter((b) => b.type === "property");
  const resortBookings = bookings.filter((b) => b.type === "resort");

  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // State-managed data for CRUD
  const [units, setUnits] = useState<PropertyUnit[]>([...initialUnits]);
  const [packages, setPackages] = useState<ResortPackage[]>([...initialPackages]);
  const [products, setProducts] = useState<AgroProduct[]>([...initialProducts]);

  // Dialog states
  const [unitDialogOpen, setUnitDialogOpen] = useState(false);
  const [pkgDialogOpen, setPkgDialogOpen] = useState(false);
  const [prodDialogOpen, setProdDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<PropertyUnit | null>(null);
  const [editingPkg, setEditingPkg] = useState<ResortPackage | null>(null);
  const [editingProd, setEditingProd] = useState<AgroProduct | null>(null);

  // Forms
  const emptyUnitForm = { name: "", size: "", price: "", beds: "3", living: "1", dining: "1", kitchen: "1", toilets: "3", balconies: "3", description: "", floorPlan: "" };
  const emptyPkgForm = { name: "", type: "day", price: "", duration: "", maxGuests: "10", description: "", includes: "", image: "" };
  const emptyProdForm = { name: "", category: "cow", price: "", weight: "", age: "", breed: "", health: "", description: "", image: "" };

  const [unitForm, setUnitForm] = useState(emptyUnitForm);
  const [pkgForm, setPkgForm] = useState(emptyPkgForm);
  const [prodForm, setProdForm] = useState(emptyProdForm);

  // Settings state
  const [settings, setSettings] = useState({
    siteName: "Captain Paradise",
    phone: "+880 1881-637074",
    email: "info@captainparadise.com",
    address: "112, Flora Pass Road, South Khulshi, Chattogram",
    facebook: "https://facebook.com/captainparadise",
    youtube: "",
    instagram: "",
    whatsapp: "+8801881637074",
    enableBooking: true,
    enableOrders: true,
    maintenanceMode: false,
  });

  // ====== UNIT CRUD ======
  const openAddUnit = () => { setEditingUnit(null); setUnitForm(emptyUnitForm); setUnitDialogOpen(true); };
  const openEditUnit = (u: PropertyUnit) => {
    setEditingUnit(u);
    setUnitForm({ name: u.name, size: u.size, price: String(u.price), beds: String(u.beds), living: String(u.living), dining: String(u.dining), kitchen: String(u.kitchen), toilets: String(u.toilets), balconies: String(u.balconies), description: u.description, floorPlan: u.floorPlan });
    setUnitDialogOpen(true);
  };
  const saveUnit = () => {
    if (!unitForm.name || !unitForm.size || !unitForm.price) { toast.error("নাম, সাইজ ও প্রাইস দিন"); return; }
    const data: PropertyUnit = {
      id: editingUnit?.id || `unit-${Date.now()}`,
      name: unitForm.name, size: unitForm.size, price: Number(unitForm.price),
      beds: Number(unitForm.beds), living: Number(unitForm.living), dining: Number(unitForm.dining),
      kitchen: Number(unitForm.kitchen), toilets: Number(unitForm.toilets), balconies: Number(unitForm.balconies),
      parking: true, description: unitForm.description, floorPlan: unitForm.floorPlan || "/placeholder.svg",
    };
    if (editingUnit) {
      setUnits((p) => p.map((u) => u.id === editingUnit.id ? data : u));
      toast.success("Unit updated!");
    } else {
      setUnits((p) => [...p, data]);
      toast.success("Unit added!");
    }
    setUnitDialogOpen(false);
  };
  const deleteUnit = (id: string) => { setUnits((p) => p.filter((u) => u.id !== id)); toast.success("Unit deleted!"); };

  // ====== PACKAGE CRUD ======
  const openAddPkg = () => { setEditingPkg(null); setPkgForm(emptyPkgForm); setPkgDialogOpen(true); };
  const openEditPkg = (p: ResortPackage) => {
    setEditingPkg(p);
    setPkgForm({ name: p.name, type: p.type, price: String(p.price), duration: p.duration, maxGuests: String(p.maxGuests), description: p.description, includes: p.includes.join(", "), image: p.image });
    setPkgDialogOpen(true);
  };
  const savePkg = () => {
    if (!pkgForm.name || !pkgForm.price) { toast.error("নাম ও প্রাইস দিন"); return; }
    const data: ResortPackage = {
      id: editingPkg?.id || `pkg-${Date.now()}`,
      name: pkgForm.name, type: pkgForm.type as "day" | "night" | "corporate", price: Number(pkgForm.price),
      duration: pkgForm.duration, maxGuests: Number(pkgForm.maxGuests), description: pkgForm.description,
      includes: pkgForm.includes.split(",").map((s) => s.trim()).filter(Boolean),
      image: pkgForm.image || "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    };
    if (editingPkg) {
      setPackages((p) => p.map((pk) => pk.id === editingPkg.id ? data : pk));
      toast.success("Package updated!");
    } else {
      setPackages((p) => [...p, data]);
      toast.success("Package added!");
    }
    setPkgDialogOpen(false);
  };
  const deletePkg = (id: string) => { setPackages((p) => p.filter((pk) => pk.id !== id)); toast.success("Package deleted!"); };

  // ====== PRODUCT CRUD ======
  const openAddProd = () => { setEditingProd(null); setProdForm(emptyProdForm); setProdDialogOpen(true); };
  const openEditProd = (p: AgroProduct) => {
    setEditingProd(p);
    setProdForm({ name: p.name, category: p.category, price: String(p.price), weight: p.weight, age: p.age, breed: p.breed, health: p.health, description: p.description, image: p.image });
    setProdDialogOpen(true);
  };
  const saveProd = () => {
    if (!prodForm.name || !prodForm.price) { toast.error("নাম ও প্রাইস দিন"); return; }
    const data: AgroProduct = {
      id: editingProd?.id || `agro-${Date.now()}`,
      name: prodForm.name, category: prodForm.category as "cow" | "goat", price: Number(prodForm.price),
      weight: prodForm.weight, age: prodForm.age, breed: prodForm.breed, health: prodForm.health,
      description: prodForm.description,
      image: prodForm.image || "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800",
      images: [prodForm.image || "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800"],
    };
    if (editingProd) {
      setProducts((p) => p.map((pr) => pr.id === editingProd.id ? data : pr));
      toast.success("Product updated!");
    } else {
      setProducts((p) => [...p, data]);
      toast.success("Product added!");
    }
    setProdDialogOpen(false);
  };
  const deleteProd = (id: string) => { setProducts((p) => p.filter((pr) => pr.id !== id)); toast.success("Product deleted!"); };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Dashboard Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              {[
                { label: "Property Units", value: units.length, icon: Building2, color: "bg-blue-500/10", tab: "units" },
                { label: "Resort Packages", value: packages.length, icon: Trees, color: "bg-green-500/10", tab: "packages" },
                { label: "Agro Products", value: products.length, icon: ShoppingBag, color: "bg-orange-500/10", tab: "products" },
                { label: "Inquiries/Bookings", value: bookings.length, icon: ClipboardList, color: "bg-purple-500/10", tab: "property-inquiries" },
                { label: "Agro Orders", value: orders.length, icon: Package, color: "bg-pink-500/10", tab: "agro-orders" },
              ].map((s) => (
                <Card key={s.label} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab(s.tab)}>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-3">Recent Inquiries & Bookings</h3>
                  {bookings.length === 0 ? (
                    <p className="text-sm text-muted-foreground">কোনো ইনকোয়ারি/বুকিং নেই</p>
                  ) : (
                    <div className="space-y-2">
                      {bookings.slice(0, 5).map((b) => (
                        <div key={b.id} className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded-md">
                          <div>
                            <p className="font-medium">{b.guestName}</p>
                            <p className="text-xs text-muted-foreground">{b.itemName}</p>
                          </div>
                          <Badge className={statusColors[b.status]}>{b.status}</Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-3">Recent Agro Orders</h3>
                  {orders.length === 0 ? (
                    <p className="text-sm text-muted-foreground">কোনো অর্ডার নেই</p>
                  ) : (
                    <div className="space-y-2">
                      {orders.slice(0, 5).map((o) => (
                        <div key={o.id} className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded-md">
                          <div>
                            <p className="font-medium">{o.customerName}</p>
                            <p className="text-xs text-muted-foreground">৳{o.totalPrice.toLocaleString()}</p>
                          </div>
                          <Badge className={statusColors[o.status]}>{o.status}</Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "property-inquiries":
        return (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Property Inquiries ({propertyInquiries.length})</h2>
            {propertyInquiries.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো প্রপার্টি ইনকোয়ারি নেই।</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {propertyInquiries.map((b) => (
                  <Card key={b.id}>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold">{b.itemName}</p>
                            <Badge className={statusColors[b.status]}>{b.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">👤 {b.guestName} • 📞 {b.phone}</p>
                          {b.email && <p className="text-sm text-muted-foreground">✉️ {b.email}</p>}
                          <p className="text-sm font-bold text-secondary mt-1">৳{b.totalPrice.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Select value={b.status} onValueChange={(v) => { updateBookingStatus(b.id, v as any); toast.success("Status updated"); }}>
                            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      case "resort-bookings":
        return (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Resort Bookings ({resortBookings.length})</h2>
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
                        <div className="flex items-center gap-2">
                          <Select value={b.status} onValueChange={(v) => { updateBookingStatus(b.id, v as any); toast.success("Status updated"); }}>
                            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      case "agro-orders":
        return (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Agro E-commerce Orders ({orders.length})</h2>
            {orders.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো অর্ডার নেই।</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <Card key={o.id}>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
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
                        <div className="flex items-center gap-2">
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
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      case "units":
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif">Property Units ({units.length})</h2>
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={openAddUnit}><Plus className="h-4 w-4 mr-2" /> Add Unit</Button>
            </div>
            <div className="space-y-3">
              {units.map((u) => (
                <Card key={u.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img src={u.floorPlan} alt={u.name} className="h-16 w-24 object-contain rounded-md bg-muted" />
                    <div className="flex-1">
                      <p className="font-semibold">{u.name} — {u.size}</p>
                      <p className="text-sm text-muted-foreground">{u.beds} Beds • {u.toilets} Baths • {u.balconies} Balconies</p>
                    </div>
                    <span className="text-secondary font-bold text-lg hidden sm:block">৳{(u.price / 100000).toFixed(0)} Lakh</span>
                    <div className="flex gap-1">
                      <Button variant="outline" size="icon" title="Edit" onClick={() => openEditUnit(u)}><Edit className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="text-destructive hover:text-destructive" title="Delete" onClick={() => deleteUnit(u.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Unit Dialog */}
            <Dialog open={unitDialogOpen} onOpenChange={setUnitDialogOpen}>
              <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                <DialogHeader><DialogTitle>{editingUnit ? "Edit Unit" : "Add New Unit"}</DialogTitle></DialogHeader>
                <div className="space-y-3">
                  <Input placeholder="Unit Name (e.g. Unit E)" value={unitForm.name} onChange={(e) => setUnitForm({ ...unitForm, name: e.target.value })} />
                  <Input placeholder="Size (e.g. 1,600 sft)" value={unitForm.size} onChange={(e) => setUnitForm({ ...unitForm, size: e.target.value })} />
                  <Input placeholder="Price (৳)" type="number" value={unitForm.price} onChange={(e) => setUnitForm({ ...unitForm, price: e.target.value })} />
                  <div className="grid grid-cols-3 gap-2">
                    <Input placeholder="Beds" type="number" value={unitForm.beds} onChange={(e) => setUnitForm({ ...unitForm, beds: e.target.value })} />
                    <Input placeholder="Toilets" type="number" value={unitForm.toilets} onChange={(e) => setUnitForm({ ...unitForm, toilets: e.target.value })} />
                    <Input placeholder="Balconies" type="number" value={unitForm.balconies} onChange={(e) => setUnitForm({ ...unitForm, balconies: e.target.value })} />
                  </div>
                  <Textarea placeholder="Description" value={unitForm.description} onChange={(e) => setUnitForm({ ...unitForm, description: e.target.value })} />
                  <Input placeholder="Floor Plan Image URL" value={unitForm.floorPlan} onChange={(e) => setUnitForm({ ...unitForm, floorPlan: e.target.value })} />
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={saveUnit}>
                    <Save className="h-4 w-4 mr-2" /> {editingUnit ? "Update Unit" : "Save Unit"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );

      case "packages":
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif">Resort Packages ({packages.length})</h2>
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={openAddPkg}><Plus className="h-4 w-4 mr-2" /> Add Package</Button>
            </div>
            <div className="space-y-3">
              {packages.map((p) => (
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
                    <span className="text-secondary font-bold text-lg hidden sm:block">৳{p.price.toLocaleString()}</span>
                    <div className="flex gap-1">
                      <Button variant="outline" size="icon" title="Edit" onClick={() => openEditPkg(p)}><Edit className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="text-destructive hover:text-destructive" title="Delete" onClick={() => deletePkg(p.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Package Dialog */}
            <Dialog open={pkgDialogOpen} onOpenChange={setPkgDialogOpen}>
              <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                <DialogHeader><DialogTitle>{editingPkg ? "Edit Package" : "Add New Package"}</DialogTitle></DialogHeader>
                <div className="space-y-3">
                  <Input placeholder="Package Name" value={pkgForm.name} onChange={(e) => setPkgForm({ ...pkgForm, name: e.target.value })} />
                  <Select value={pkgForm.type} onValueChange={(v) => setPkgForm({ ...pkgForm, type: v as any })}>
                    <SelectTrigger><SelectValue placeholder="Package Type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="day">Day Package</SelectItem>
                      <SelectItem value="night">Night Stay</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Price per person (৳)" type="number" value={pkgForm.price} onChange={(e) => setPkgForm({ ...pkgForm, price: e.target.value })} />
                  <Input placeholder="Duration" value={pkgForm.duration} onChange={(e) => setPkgForm({ ...pkgForm, duration: e.target.value })} />
                  <Input placeholder="Max Guests" type="number" value={pkgForm.maxGuests} onChange={(e) => setPkgForm({ ...pkgForm, maxGuests: e.target.value })} />
                  <Textarea placeholder="Description" value={pkgForm.description} onChange={(e) => setPkgForm({ ...pkgForm, description: e.target.value })} />
                  <Input placeholder="Includes (comma-separated)" value={pkgForm.includes} onChange={(e) => setPkgForm({ ...pkgForm, includes: e.target.value })} />
                  <Input placeholder="Image URL" value={pkgForm.image} onChange={(e) => setPkgForm({ ...pkgForm, image: e.target.value })} />
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={savePkg}>
                    <Save className="h-4 w-4 mr-2" /> {editingPkg ? "Update Package" : "Save Package"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );

      case "products":
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif">Agro Products ({products.length})</h2>
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={openAddProd}><Plus className="h-4 w-4 mr-2" /> Add Product</Button>
            </div>
            <div className="space-y-3">
              {products.map((p) => (
                <Card key={p.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <img src={p.image} alt={p.name} className="h-16 w-24 object-cover rounded-md" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{p.name}</p>
                        <Badge variant="outline" className="uppercase text-xs">{p.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{p.breed} • {p.weight} • {p.age}</p>
                    </div>
                    <span className="text-secondary font-bold text-lg hidden sm:block">৳{p.price.toLocaleString()}</span>
                    <div className="flex gap-1">
                      <Button variant="outline" size="icon" title="Edit" onClick={() => openEditProd(p)}><Edit className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="text-destructive hover:text-destructive" title="Delete" onClick={() => deleteProd(p.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Product Dialog */}
            <Dialog open={prodDialogOpen} onOpenChange={setProdDialogOpen}>
              <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                <DialogHeader><DialogTitle>{editingProd ? "Edit Product" : "Add New Product"}</DialogTitle></DialogHeader>
                <div className="space-y-3">
                  <Input placeholder="Product Name" value={prodForm.name} onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })} />
                  <Select value={prodForm.category} onValueChange={(v) => setProdForm({ ...prodForm, category: v as any })}>
                    <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cow">🐄 Cow</SelectItem>
                      <SelectItem value="goat">🐐 Goat</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Price (৳)" type="number" value={prodForm.price} onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })} />
                  <Input placeholder="Breed" value={prodForm.breed} onChange={(e) => setProdForm({ ...prodForm, breed: e.target.value })} />
                  <Input placeholder="Weight" value={prodForm.weight} onChange={(e) => setProdForm({ ...prodForm, weight: e.target.value })} />
                  <Input placeholder="Age" value={prodForm.age} onChange={(e) => setProdForm({ ...prodForm, age: e.target.value })} />
                  <Input placeholder="Health Status" value={prodForm.health} onChange={(e) => setProdForm({ ...prodForm, health: e.target.value })} />
                  <Textarea placeholder="Description" value={prodForm.description} onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })} />
                  <Input placeholder="Image URL" value={prodForm.image} onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })} />
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={saveProd}>
                    <Save className="h-4 w-4 mr-2" /> {editingProd ? "Update Product" : "Save Product"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );

      case "settings":
        return (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* General */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2"><Globe className="h-5 w-5 text-secondary" /> General Settings</h3>
                  <div className="space-y-3">
                    <div>
                      <Label>Site Name</Label>
                      <Input value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} />
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <Input value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} />
                    </div>
                    <div>
                      <Label>Address</Label>
                      <Textarea value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2"><Globe className="h-5 w-5 text-secondary" /> Social Media</h3>
                  <div className="space-y-3">
                    <div>
                      <Label>Facebook URL</Label>
                      <Input value={settings.facebook} onChange={(e) => setSettings({ ...settings, facebook: e.target.value })} />
                    </div>
                    <div>
                      <Label>Instagram URL</Label>
                      <Input value={settings.instagram} onChange={(e) => setSettings({ ...settings, instagram: e.target.value })} />
                    </div>
                    <div>
                      <Label>YouTube URL</Label>
                      <Input value={settings.youtube} onChange={(e) => setSettings({ ...settings, youtube: e.target.value })} />
                    </div>
                    <div>
                      <Label>WhatsApp Number</Label>
                      <Input value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Feature Toggles */}
              <Card className="lg:col-span-2">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg">Feature Controls</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium text-sm">Resort Booking</p>
                        <p className="text-xs text-muted-foreground">Allow resort bookings</p>
                      </div>
                      <Switch checked={settings.enableBooking} onCheckedChange={(v) => setSettings({ ...settings, enableBooking: v })} />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium text-sm">Agro Orders</p>
                        <p className="text-xs text-muted-foreground">Allow agro e-commerce</p>
                      </div>
                      <Switch checked={settings.enableOrders} onCheckedChange={(v) => setSettings({ ...settings, enableOrders: v })} />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium text-sm">Maintenance Mode</p>
                        <p className="text-xs text-muted-foreground">Show maintenance page</p>
                      </div>
                      <Switch checked={settings.maintenanceMode} onCheckedChange={(v) => setSettings({ ...settings, maintenanceMode: v })} />
                    </div>
                  </div>
                  <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => toast.success("Settings saved! (Demo mode)")}>
                    <Save className="h-4 w-4 mr-2" /> Save Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pt-16">
      <AdminSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        collapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
      />
      <div className={cn(
        "transition-all duration-300 p-6",
        sidebarCollapsed ? "ml-16" : "ml-60"
      )}>
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;
