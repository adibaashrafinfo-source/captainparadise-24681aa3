import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Building2, Trees, ShoppingBag, ClipboardList, Plus, Edit, Trash2, Package, Save, Globe, LogOut, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ImageUpload from "@/components/admin/ImageUpload";
import DashboardAnalytics from "@/components/admin/DashboardAnalytics";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
};

interface DbPropertyUnit {
  id: string;
  name: string;
  size: string;
  price: number;
  floor_plan: string | null;
  beds: number;
  living: number;
  dining: number;
  kitchen: number;
  toilets: number;
  balconies: number;
  parking: boolean;
  description: string | null;
  sort_order: number;
}

interface DbResortPackage {
  id: string;
  name: string;
  type: string;
  price: number;
  image: string | null;
  description: string | null;
  includes: string[] | null;
  duration: string | null;
  max_guests: number;
  sort_order: number;
}

interface DbAgroProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string | null;
  images: string[] | null;
  description: string | null;
  weight: string | null;
  age: string | null;
  breed: string | null;
  health: string | null;
  sort_order: number;
}

const AdminDashboard = () => {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);

  // Database-driven state
  const [units, setUnits] = useState<DbPropertyUnit[]>([]);
  const [packages, setPackages] = useState<DbResortPackage[]>([]);
  const [products, setProducts] = useState<DbAgroProduct[]>([]);
  const [dbOrders, setDbOrders] = useState<any[]>([]);
  const [dbBookings, setDbBookings] = useState<any[]>([]);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [jobListings, setJobListings] = useState<any[]>([]);
  const [jobApplications, setJobApplications] = useState<any[]>([]);
  const [contactInquiries, setContactInquiries] = useState<any[]>([]);
  const [plots, setPlots] = useState<any[]>([]);
  const propertyInquiries = dbBookings.filter((b: any) => b.type === "property");
  const resortBookings = dbBookings.filter((b: any) => b.type === "resort");

  // Blog/Job/Plot dialog states
  const [blogDialogOpen, setBlogDialogOpen] = useState(false);
  const [jobDialogOpen, setJobDialogOpen] = useState(false);
  const [plotDialogOpen, setPlotDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<any>(null);
  const [editingJob, setEditingJob] = useState<any>(null);
  const [editingPlot, setEditingPlot] = useState<any>(null);
  const emptyBlogForm = { title: "", slug: "", content: "", image: "", author: "Captain Group", published: false };
  const emptyJobForm = { title: "", department: "General", description: "", requirements: "", status: "active" };
  const emptyPlotForm = { plot_number: "", size_katha: "3", price_per_katha: "0", status: "available", type: "ongoing", location: "", image: "", description: "", features: "" };
  const [blogForm, setBlogForm] = useState(emptyBlogForm);
  const [jobForm, setJobForm] = useState(emptyJobForm);
  const [plotForm, setPlotForm] = useState(emptyPlotForm);

  // Dialog states
  const [unitDialogOpen, setUnitDialogOpen] = useState(false);
  const [pkgDialogOpen, setPkgDialogOpen] = useState(false);
  const [prodDialogOpen, setProdDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<DbPropertyUnit | null>(null);
  const [editingPkg, setEditingPkg] = useState<DbResortPackage | null>(null);
  const [editingProd, setEditingProd] = useState<DbAgroProduct | null>(null);

  // Forms
  const emptyUnitForm = { name: "", size: "1,600 sft", price: "2700000", beds: "3", living: "1", dining: "1", kitchen: "1", toilets: "3", balconies: "3", description: "", floorPlan: "" };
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

  // Auth guard
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/admin/login");
    }
  }, [user, authLoading, navigate]);

  // Fetch data
  const fetchData = async () => {
    setDataLoading(true);
    const [unitsRes, pkgRes, prodRes, ordersRes, bookingsRes, blogRes, jobRes, appRes, contactRes, plotsRes] = await Promise.all([
      supabase.from("property_units").select("*").order("sort_order"),
      supabase.from("resort_packages").select("*").order("sort_order"),
      supabase.from("agro_products").select("*").order("sort_order"),
      supabase.from("orders").select("*, order_items(*)").order("created_at", { ascending: false }),
      supabase.from("bookings").select("*").order("created_at", { ascending: false }),
      supabase.from("blog_posts").select("*").order("created_at", { ascending: false }),
      supabase.from("job_listings").select("*").order("created_at", { ascending: false }),
      supabase.from("job_applications").select("*").order("created_at", { ascending: false }),
      supabase.from("contact_inquiries").select("*").order("created_at", { ascending: false }),
      supabase.from("plots").select("*").order("sort_order"),
    ]);
    if (unitsRes.data) setUnits(unitsRes.data as DbPropertyUnit[]);
    if (pkgRes.data) setPackages(pkgRes.data as DbResortPackage[]);
    if (prodRes.data) setProducts(prodRes.data as DbAgroProduct[]);
    if (ordersRes.data) setDbOrders(ordersRes.data);
    if (bookingsRes.data) setDbBookings(bookingsRes.data);
    if (blogRes.data) setBlogPosts(blogRes.data);
    if (jobRes.data) setJobListings(jobRes.data);
    if (appRes.data) setJobApplications(appRes.data);
    if (contactRes.data) setContactInquiries(contactRes.data);
    if (plotsRes.data) setPlots(plotsRes.data);
    setDataLoading(false);
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  // ====== UNIT CRUD ======
  const openAddUnit = () => { setEditingUnit(null); setUnitForm(emptyUnitForm); setUnitDialogOpen(true); };
  const openEditUnit = (u: DbPropertyUnit) => {
    setEditingUnit(u);
    setUnitForm({ name: u.name, size: u.size, price: String(u.price), beds: String(u.beds), living: String(u.living), dining: String(u.dining), kitchen: String(u.kitchen), toilets: String(u.toilets), balconies: String(u.balconies), description: u.description || "", floorPlan: u.floor_plan || "" });
    setUnitDialogOpen(true);
  };
  const saveUnit = async () => {
    if (!unitForm.name || !unitForm.size || !unitForm.price) { toast.error("নাম, সাইজ ও প্রাইস দিন"); return; }
    const payload = {
      name: unitForm.name, size: unitForm.size, price: Number(unitForm.price),
      beds: Number(unitForm.beds), living: Number(unitForm.living), dining: Number(unitForm.dining),
      kitchen: Number(unitForm.kitchen), toilets: Number(unitForm.toilets), balconies: Number(unitForm.balconies),
      parking: true, description: unitForm.description, floor_plan: unitForm.floorPlan || null,
    };
    if (editingUnit) {
      const { error } = await supabase.from("property_units").update(payload).eq("id", editingUnit.id);
      if (error) { toast.error("আপডেট ব্যর্থ: " + error.message); return; }
      toast.success("Unit updated!");
    } else {
      const { error } = await supabase.from("property_units").insert(payload);
      if (error) { toast.error("সেভ ব্যর্থ: " + error.message); return; }
      toast.success("Unit added!");
    }
    setUnitDialogOpen(false);
    fetchData();
  };
  const deleteUnit = async (id: string) => {
    const { error } = await supabase.from("property_units").delete().eq("id", id);
    if (error) { toast.error("ডিলিট ব্যর্থ: " + error.message); return; }
    toast.success("Unit deleted!");
    fetchData();
  };

  // ====== PACKAGE CRUD ======
  const openAddPkg = () => { setEditingPkg(null); setPkgForm(emptyPkgForm); setPkgDialogOpen(true); };
  const openEditPkg = (p: DbResortPackage) => {
    setEditingPkg(p);
    setPkgForm({ name: p.name, type: p.type, price: String(p.price), duration: p.duration || "", maxGuests: String(p.max_guests), description: p.description || "", includes: (p.includes || []).join(", "), image: p.image || "" });
    setPkgDialogOpen(true);
  };
  const savePkg = async () => {
    if (!pkgForm.name || !pkgForm.price) { toast.error("নাম ও প্রাইস দিন"); return; }
    const payload = {
      name: pkgForm.name, type: pkgForm.type, price: Number(pkgForm.price),
      duration: pkgForm.duration, max_guests: Number(pkgForm.maxGuests), description: pkgForm.description,
      includes: pkgForm.includes.split(",").map((s) => s.trim()).filter(Boolean),
      image: pkgForm.image || null,
    };
    if (editingPkg) {
      const { error } = await supabase.from("resort_packages").update(payload).eq("id", editingPkg.id);
      if (error) { toast.error("আপডেট ব্যর্থ: " + error.message); return; }
      toast.success("Package updated!");
    } else {
      const { error } = await supabase.from("resort_packages").insert(payload);
      if (error) { toast.error("সেভ ব্যর্থ: " + error.message); return; }
      toast.success("Package added!");
    }
    setPkgDialogOpen(false);
    fetchData();
  };
  const deletePkg = async (id: string) => {
    const { error } = await supabase.from("resort_packages").delete().eq("id", id);
    if (error) { toast.error("ডিলিট ব্যর্থ: " + error.message); return; }
    toast.success("Package deleted!");
    fetchData();
  };

  // ====== PRODUCT CRUD ======
  const openAddProd = () => { setEditingProd(null); setProdForm(emptyProdForm); setProdDialogOpen(true); };
  const openEditProd = (p: DbAgroProduct) => {
    setEditingProd(p);
    setProdForm({ name: p.name, category: p.category, price: String(p.price), weight: p.weight || "", age: p.age || "", breed: p.breed || "", health: p.health || "", description: p.description || "", image: p.image || "" });
    setProdDialogOpen(true);
  };
  const saveProd = async () => {
    if (!prodForm.name || !prodForm.price) { toast.error("নাম ও প্রাইস দিন"); return; }
    const payload = {
      name: prodForm.name, category: prodForm.category, price: Number(prodForm.price),
      weight: prodForm.weight, age: prodForm.age, breed: prodForm.breed, health: prodForm.health,
      description: prodForm.description,
      image: prodForm.image || null,
      images: prodForm.image ? [prodForm.image] : [],
    };
    if (editingProd) {
      const { error } = await supabase.from("agro_products").update(payload).eq("id", editingProd.id);
      if (error) { toast.error("আপডেট ব্যর্থ: " + error.message); return; }
      toast.success("Product updated!");
    } else {
      const { error } = await supabase.from("agro_products").insert(payload);
      if (error) { toast.error("সেভ ব্যর্থ: " + error.message); return; }
      toast.success("Product added!");
    }
    setProdDialogOpen(false);
    fetchData();
  };
  const deleteProd = async (id: string) => {
    const { error } = await supabase.from("agro_products").delete().eq("id", id);
    if (error) { toast.error("ডিলিট ব্যর্থ: " + error.message); return; }
    toast.success("Product deleted!");
    fetchData();
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/admin/login");
    toast.success("লগআউট সফল!");
  };

  const updateBookingStatusDb = async (id: string, status: string) => {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
    if (error) { toast.error("স্ট্যাটাস আপডেট ব্যর্থ"); return; }
    setDbBookings((prev) => prev.map((b: any) => b.id === id ? { ...b, status } : b));
    toast.success("Status updated");
  };

  const updateOrderStatusDb = async (id: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) { toast.error("স্ট্যাটাস আপডেট ব্যর্থ"); return; }
    setDbOrders((prev) => prev.map((o: any) => o.id === id ? { ...o, status } : o));
    toast.success("Status updated");
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif">Dashboard Overview</h2>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" /> Logout
              </Button>
            </div>
            {!isAdmin && (
              <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800 text-sm">
                ⚠️ আপনার Admin role নেই। ডাটা দেখতে পারবেন কিন্তু পরিবর্তন করতে পারবেন না।
              </div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              {[
                { label: "Property Units", value: units.length, icon: Building2, color: "bg-blue-500/10", tab: "units" },
                { label: "Resort Packages", value: packages.length, icon: Trees, color: "bg-green-500/10", tab: "packages" },
                { label: "Agro Products", value: products.length, icon: ShoppingBag, color: "bg-orange-500/10", tab: "products" },
                { label: "Inquiries/Bookings", value: dbBookings.length, icon: ClipboardList, color: "bg-purple-500/10", tab: "property-inquiries" },
                { label: "Agro Orders", value: dbOrders.length, icon: Package, color: "bg-pink-500/10", tab: "agro-orders" },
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
            {dataLoading ? (
              <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-3">Recent Inquiries & Bookings</h3>
                    {dbBookings.length === 0 ? (
                      <p className="text-sm text-muted-foreground">কোনো ইনকোয়ারি/বুকিং নেই</p>
                    ) : (
                      <div className="space-y-2">
                        {dbBookings.slice(0, 5).map((b) => (
                          <div key={b.id} className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded-md">
                            <div>
                              <p className="font-medium">{b.guest_name}</p>
                              <p className="text-xs text-muted-foreground">{b.item_name}</p>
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
                    {dbOrders.length === 0 ? (
                      <p className="text-sm text-muted-foreground">কোনো অর্ডার নেই</p>
                    ) : (
                      <div className="space-y-2">
                        {dbOrders.slice(0, 5).map((o) => (
                          <div key={o.id} className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded-md">
                            <div>
                              <p className="font-medium">{o.customer_name}</p>
                              <p className="text-xs text-muted-foreground">৳{o.total_price.toLocaleString()}</p>
                            </div>
                            <Badge className={statusColors[o.status]}>{o.status}</Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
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
                            <p className="font-semibold">{b.item_name}</p>
                            <Badge className={statusColors[b.status]}>{b.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">👤 {b.guest_name} • 📞 {b.phone}</p>
                          {b.email && <p className="text-sm text-muted-foreground">✉️ {b.email}</p>}
                          <p className="text-sm font-bold text-secondary mt-1">৳{b.total_price.toLocaleString()}</p>
                        </div>
                        <Select value={b.status} onValueChange={(v) => { updateBookingStatusDb(b.id, v as any); }}>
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
                            <p className="font-semibold">{b.item_name}</p>
                            <Badge className={statusColors[b.status]}>{b.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">👤 {b.guest_name} • 📞 {b.phone} • 📅 {b.check_in} • 👥 {b.guests}</p>
                          <p className="text-sm font-bold text-secondary mt-1">৳{b.total_price.toLocaleString()}</p>
                        </div>
                        <Select value={b.status} onValueChange={(v) => { updateBookingStatusDb(b.id, v as any); }}>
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
          </div>
        );

      case "agro-orders":
        return (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Agro E-commerce Orders ({dbOrders.length})</h2>
            {dbOrders.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">No orders found yet.</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {dbOrders.map((o) => (
                  <Card key={o.id}>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <p className="font-semibold break-all">{o.id}</p>
                            <Badge className={statusColors[o.status]}>{o.status}</Badge>
                            <Badge variant="outline">{o.payment_method.toUpperCase()}</Badge>
                            <Badge variant="outline">{o.delivery_option === "delivery" ? "🚚 Delivery" : "🏪 Pickup"}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">👤 {o.customer_name} • 📞 {o.phone}</p>
                          {o.address && <p className="text-sm text-muted-foreground break-words">📍 {o.address}</p>}
                          <p className="text-xs text-muted-foreground mt-1">{new Date(o.created_at).toLocaleString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</p>
                          <div className="mt-2 space-y-1">
                            {(o.order_items || []).map((i: any) => (
                              <p key={i.id} className="text-sm">• {i.product_name} × {i.quantity} = ৳{(i.price * i.quantity).toLocaleString()}</p>
                            ))}
                          </div>
                          <p className="text-sm font-bold text-secondary mt-2">Total: ৳{o.total_price.toLocaleString()}</p>
                        </div>
                        <div className="flex flex-col gap-2 w-full sm:w-auto">
                          <Select value={o.status} onValueChange={(v) => { updateOrderStatusDb(o.id, v as any); }}>
                            <SelectTrigger className="w-full sm:w-36"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="processing">Processing</SelectItem>
                              <SelectItem value="shipped">Shipped</SelectItem>
                              <SelectItem value="delivered">Delivered</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            variant="outline"
                            className="text-destructive hover:text-destructive"
                            onClick={async () => {
                              if (!window.confirm("Delete this order permanently?")) return;
                              const { error: itemsError } = await supabase.from("order_items").delete().eq("order_id", o.id);
                              if (itemsError) { toast.error(itemsError.message); return; }
                              const { error: orderError } = await supabase.from("orders").delete().eq("id", o.id);
                              if (orderError) { toast.error(orderError.message); return; }
                              toast.success("Order deleted!");
                              fetchData();
                            }}
                          >
                            <Trash2 className="h-4 w-4 mr-2" /> Delete
                          </Button>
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
            {dataLoading ? (
              <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin" /></div>
            ) : units.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো ইউনিট নেই। নতুন ইউনিট যোগ করুন।</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {units.map((u) => (
                  <Card key={u.id}>
                    <CardContent className="p-4 flex items-center gap-4">
                      {u.floor_plan ? (
                        <img src={u.floor_plan} alt={u.name} className="h-16 w-24 object-contain rounded-md bg-muted" />
                      ) : (
                        <div className="h-16 w-24 bg-muted rounded-md flex items-center justify-center text-muted-foreground text-xs">No Image</div>
                      )}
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
            )}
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
                  <ImageUpload value={unitForm.floorPlan} onChange={(url) => setUnitForm({ ...unitForm, floorPlan: url })} folder="property" />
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
            {dataLoading ? (
              <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin" /></div>
            ) : packages.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো প্যাকেজ নেই। নতুন প্যাকেজ যোগ করুন।</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {packages.map((p) => (
                  <Card key={p.id}>
                    <CardContent className="p-4 flex items-center gap-4">
                      {p.image ? (
                        <img src={p.image} alt={p.name} className="h-16 w-24 object-cover rounded-md" />
                      ) : (
                        <div className="h-16 w-24 bg-muted rounded-md flex items-center justify-center text-muted-foreground text-xs">No Image</div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{p.name}</p>
                          <Badge variant="outline" className="uppercase text-xs">{p.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{p.duration} • Up to {p.max_guests} guests</p>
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
            )}
            <Dialog open={pkgDialogOpen} onOpenChange={setPkgDialogOpen}>
              <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                <DialogHeader><DialogTitle>{editingPkg ? "Edit Package" : "Add New Package"}</DialogTitle></DialogHeader>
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
                  <Input placeholder="Duration" value={pkgForm.duration} onChange={(e) => setPkgForm({ ...pkgForm, duration: e.target.value })} />
                  <Input placeholder="Max Guests" type="number" value={pkgForm.maxGuests} onChange={(e) => setPkgForm({ ...pkgForm, maxGuests: e.target.value })} />
                  <Textarea placeholder="Description" value={pkgForm.description} onChange={(e) => setPkgForm({ ...pkgForm, description: e.target.value })} />
                  <Input placeholder="Includes (comma-separated)" value={pkgForm.includes} onChange={(e) => setPkgForm({ ...pkgForm, includes: e.target.value })} />
                  <ImageUpload value={pkgForm.image} onChange={(url) => setPkgForm({ ...pkgForm, image: url })} folder="resort" />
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
            {dataLoading ? (
              <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin" /></div>
            ) : products.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো প্রোডাক্ট নেই। নতুন প্রোডাক্ট যোগ করুন।</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {products.map((p) => (
                  <Card key={p.id}>
                    <CardContent className="p-4 flex items-center gap-4">
                      {p.image ? (
                        <img src={p.image} alt={p.name} className="h-16 w-24 object-cover rounded-md" />
                      ) : (
                        <div className="h-16 w-24 bg-muted rounded-md flex items-center justify-center text-muted-foreground text-xs">No Image</div>
                      )}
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
            )}
            <Dialog open={prodDialogOpen} onOpenChange={setProdDialogOpen}>
              <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                <DialogHeader><DialogTitle>{editingProd ? "Edit Product" : "Add New Product"}</DialogTitle></DialogHeader>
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
                  <Input placeholder="Weight" value={prodForm.weight} onChange={(e) => setProdForm({ ...prodForm, weight: e.target.value })} />
                  <Input placeholder="Age" value={prodForm.age} onChange={(e) => setProdForm({ ...prodForm, age: e.target.value })} />
                  <Input placeholder="Health Status" value={prodForm.health} onChange={(e) => setProdForm({ ...prodForm, health: e.target.value })} />
                  <Textarea placeholder="Description" value={prodForm.description} onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })} />
                  <ImageUpload value={prodForm.image} onChange={(url) => setProdForm({ ...prodForm, image: url })} folder="agro" />
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={saveProd}>
                    <Save className="h-4 w-4 mr-2" /> {editingProd ? "Update Product" : "Save Product"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );

      case "blog":
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif">Blog Posts</h2>
              <Button onClick={() => { setEditingBlog(null); setBlogForm(emptyBlogForm); setBlogDialogOpen(true); }} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <Plus className="h-4 w-4 mr-2" /> Add Post
              </Button>
            </div>
            {blogPosts.length === 0 ? <p className="text-muted-foreground">No blog posts yet.</p> : (
              <div className="space-y-3">
                {blogPosts.map((post: any) => (
                  <Card key={post.id}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{post.title}</h3>
                        <p className="text-sm text-muted-foreground">/{post.slug} · {post.author} · {new Date(post.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={post.published ? "default" : "secondary"}>{post.published ? "Published" : "Draft"}</Badge>
                        <Button size="icon" variant="ghost" onClick={() => {
                          setEditingBlog(post);
                          setBlogForm({ title: post.title, slug: post.slug, content: post.content || "", image: post.image || "", author: post.author, published: post.published });
                          setBlogDialogOpen(true);
                        }}><Edit className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" className="text-destructive" onClick={async () => {
                          await supabase.from("blog_posts").delete().eq("id", post.id);
                          toast.success("Post deleted"); fetchData();
                        }}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            <Dialog open={blogDialogOpen} onOpenChange={setBlogDialogOpen}>
              <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                <DialogHeader><DialogTitle>{editingBlog ? "Edit Post" : "Add Post"}</DialogTitle></DialogHeader>
                <div className="space-y-3">
                  <div><Label>Title</Label><Input value={blogForm.title} onChange={(e) => {
                    const title = e.target.value;
                    setBlogForm({ ...blogForm, title, slug: editingBlog ? blogForm.slug : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") });
                  }} /></div>
                  <div><Label>Slug</Label><Input value={blogForm.slug} onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })} /></div>
                  <div><Label>Author</Label><Input value={blogForm.author} onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })} /></div>
                  <div><Label>Content</Label><Textarea rows={6} value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} /></div>
                  <ImageUpload value={blogForm.image} onChange={(url) => setBlogForm({ ...blogForm, image: url })} folder="blog" />
                  <div className="flex items-center gap-2">
                    <Switch checked={blogForm.published} onCheckedChange={(v) => setBlogForm({ ...blogForm, published: v })} />
                    <Label>{blogForm.published ? "Published" : "Draft"}</Label>
                  </div>
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={async () => {
                    if (!blogForm.title || !blogForm.slug) { toast.error("Title and slug required"); return; }
                    const payload = { title: blogForm.title, slug: blogForm.slug, content: blogForm.content, image: blogForm.image || null, author: blogForm.author, published: blogForm.published };
                    if (editingBlog) {
                      const { error } = await supabase.from("blog_posts").update(payload).eq("id", editingBlog.id);
                      if (error) { toast.error(error.message); return; }
                      toast.success("Post updated!");
                    } else {
                      const { error } = await supabase.from("blog_posts").insert(payload);
                      if (error) { toast.error(error.message); return; }
                      toast.success("Post added!");
                    }
                    setBlogDialogOpen(false); fetchData();
                  }}><Save className="h-4 w-4 mr-2" /> {editingBlog ? "Update" : "Save"}</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );

      case "careers":
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif">Job Listings</h2>
              <Button onClick={() => { setEditingJob(null); setJobForm(emptyJobForm); setJobDialogOpen(true); }} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <Plus className="h-4 w-4 mr-2" /> Add Job
              </Button>
            </div>
            {jobListings.length === 0 ? <p className="text-muted-foreground">No job listings.</p> : (
              <div className="space-y-3">
                {jobListings.map((job: any) => (
                  <Card key={job.id}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{job.title}</h3>
                        <p className="text-sm text-muted-foreground">{job.department} · {job.status}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="icon" variant="ghost" onClick={() => {
                          setEditingJob(job);
                          setJobForm({ title: job.title, department: job.department, description: job.description || "", requirements: job.requirements || "", status: job.status });
                          setJobDialogOpen(true);
                        }}><Edit className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" className="text-destructive" onClick={async () => {
                          await supabase.from("job_listings").delete().eq("id", job.id);
                          toast.success("Job deleted"); fetchData();
                        }}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            {/* Job Applications */}
            <h3 className="text-xl font-bold font-serif mt-8 mb-4">Applications ({jobApplications.length})</h3>
            {jobApplications.length === 0 ? <p className="text-muted-foreground">No applications yet.</p> : (
              <div className="space-y-2">
                {jobApplications.map((app: any) => (
                  <Card key={app.id}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{app.name}</p>
                        <p className="text-sm text-muted-foreground">{app.job_title} · {app.email} · {app.phone}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {app.cv_url && <a href={app.cv_url} target="_blank" rel="noopener noreferrer"><Button size="sm" variant="outline">CV</Button></a>}
                        <Button size="icon" variant="ghost" className="text-destructive" onClick={async () => {
                          await supabase.from("job_applications").delete().eq("id", app.id);
                          toast.success("Application deleted"); fetchData();
                        }}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            <Dialog open={jobDialogOpen} onOpenChange={setJobDialogOpen}>
              <DialogContent className="max-w-lg">
                <DialogHeader><DialogTitle>{editingJob ? "Edit Job" : "Add Job"}</DialogTitle></DialogHeader>
                <div className="space-y-3">
                  <div><Label>Title</Label><Input value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} /></div>
                  <div><Label>Department</Label><Input value={jobForm.department} onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })} /></div>
                  <div><Label>Description</Label><Textarea rows={4} value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} /></div>
                  <div><Label>Requirements</Label><Textarea rows={3} value={jobForm.requirements} onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })} /></div>
                  <div><Label>Status</Label>
                    <Select value={jobForm.status} onValueChange={(v) => setJobForm({ ...jobForm, status: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent><SelectItem value="active">Active</SelectItem><SelectItem value="closed">Closed</SelectItem></SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={async () => {
                    if (!jobForm.title) { toast.error("Title required"); return; }
                    const payload = { title: jobForm.title, department: jobForm.department, description: jobForm.description, requirements: jobForm.requirements, status: jobForm.status };
                    if (editingJob) {
                      const { error } = await supabase.from("job_listings").update(payload).eq("id", editingJob.id);
                      if (error) { toast.error(error.message); return; }
                      toast.success("Job updated!");
                    } else {
                      const { error } = await supabase.from("job_listings").insert(payload);
                      if (error) { toast.error(error.message); return; }
                      toast.success("Job added!");
                    }
                    setJobDialogOpen(false); fetchData();
                  }}><Save className="h-4 w-4 mr-2" /> {editingJob ? "Update" : "Save"}</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );

      case "plots":
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif">Plots ({plots.length})</h2>
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => { setEditingPlot(null); setPlotForm(emptyPlotForm); setPlotDialogOpen(true); }}>
                <Plus className="h-4 w-4 mr-2" /> Add Plot
              </Button>
            </div>
            {plots.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো প্লট নেই। নতুন প্লট যোগ করুন।</CardContent></Card>
            ) : (
              <div className="space-y-3">
                {plots.map((p: any) => (
                  <Card key={p.id}>
                    <CardContent className="p-4 flex items-center gap-4">
                      {p.image ? (
                        <img src={p.image} alt={`Plot ${p.plot_number}`} className="h-16 w-24 object-cover rounded-md" />
                      ) : (
                        <div className="h-16 w-24 bg-muted rounded-md flex items-center justify-center text-muted-foreground text-xs">No Image</div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">Plot {p.plot_number}</p>
                          <Badge variant={p.status === "available" ? "default" : p.status === "sold" ? "destructive" : "secondary"}>{p.status}</Badge>
                          <Badge variant="outline" className="text-xs uppercase">{p.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{p.size_katha} কাঠা • ৳{Number(p.price_per_katha).toLocaleString()}/কাঠা{p.location ? ` • ${p.location}` : ""}</p>
                      </div>
                      <span className="text-secondary font-bold text-lg hidden sm:block">৳{Number(p.total_price).toLocaleString()}</span>
                      <div className="flex gap-1">
                        <Button variant="outline" size="icon" title="Edit" onClick={() => {
                          setEditingPlot(p);
                          setPlotForm({
                            plot_number: p.plot_number, size_katha: String(p.size_katha), price_per_katha: String(p.price_per_katha),
                            status: p.status, type: p.type, location: p.location || "", image: p.image || "",
                            description: p.description || "", features: (p.features || []).join(", "),
                          });
                          setPlotDialogOpen(true);
                        }}><Edit className="h-4 w-4" /></Button>
                        <Button variant="outline" size="icon" className="text-destructive hover:text-destructive" title="Delete" onClick={async () => {
                          const { error } = await supabase.from("plots").delete().eq("id", p.id);
                          if (error) { toast.error("ডিলিট ব্যর্থ"); return; }
                          toast.success("Plot deleted!"); fetchData();
                        }}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            <Dialog open={plotDialogOpen} onOpenChange={setPlotDialogOpen}>
              <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                <DialogHeader><DialogTitle>{editingPlot ? "Edit Plot" : "Add New Plot"}</DialogTitle></DialogHeader>
                <div className="space-y-3">
                  <Input placeholder="Plot Number (e.g. A-101)" value={plotForm.plot_number} onChange={(e) => setPlotForm({ ...plotForm, plot_number: e.target.value })} />
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="Size (কাঠা)" type="number" value={plotForm.size_katha} onChange={(e) => setPlotForm({ ...plotForm, size_katha: e.target.value })} />
                    <Input placeholder="Price per কাঠা (৳)" type="number" value={plotForm.price_per_katha} onChange={(e) => setPlotForm({ ...plotForm, price_per_katha: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Select value={plotForm.status} onValueChange={(v) => setPlotForm({ ...plotForm, status: v })}>
                      <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="reserved">Reserved</SelectItem>
                        <SelectItem value="sold">Sold</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={plotForm.type} onValueChange={(v) => setPlotForm({ ...plotForm, type: v })}>
                      <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ongoing">Ongoing</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Input placeholder="Location" value={plotForm.location} onChange={(e) => setPlotForm({ ...plotForm, location: e.target.value })} />
                  <Textarea placeholder="Description" value={plotForm.description} onChange={(e) => setPlotForm({ ...plotForm, description: e.target.value })} />
                  <Input placeholder="Features (comma-separated)" value={plotForm.features} onChange={(e) => setPlotForm({ ...plotForm, features: e.target.value })} />
                  <ImageUpload value={plotForm.image} onChange={(url) => setPlotForm({ ...plotForm, image: url })} folder="plots" />
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={async () => {
                    if (!plotForm.plot_number || !plotForm.size_katha) { toast.error("Plot number ও size দিন"); return; }
                    const payload = {
                      plot_number: plotForm.plot_number, size_katha: Number(plotForm.size_katha), price_per_katha: Number(plotForm.price_per_katha),
                      status: plotForm.status, type: plotForm.type, location: plotForm.location || null,
                      image: plotForm.image || null, description: plotForm.description || null,
                      features: plotForm.features.split(",").map((s) => s.trim()).filter(Boolean),
                    };
                    if (editingPlot) {
                      const { error } = await supabase.from("plots").update(payload).eq("id", editingPlot.id);
                      if (error) { toast.error("আপডেট ব্যর্থ: " + error.message); return; }
                      toast.success("Plot updated!");
                    } else {
                      const { error } = await supabase.from("plots").insert(payload);
                      if (error) { toast.error("সেভ ব্যর্থ: " + error.message); return; }
                      toast.success("Plot added!");
                    }
                    setPlotDialogOpen(false); fetchData();
                  }}>
                    <Save className="h-4 w-4 mr-2" /> {editingPlot ? "Update Plot" : "Save Plot"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );

      case "contact-inquiries":
        return (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Contact Inquiries ({contactInquiries.length})</h2>
            {contactInquiries.length === 0 ? <p className="text-muted-foreground">No inquiries yet.</p> : (
              <div className="space-y-3">
                {contactInquiries.map((inq: any) => (
                  <Card key={inq.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold">{inq.name}</p>
                          <p className="text-sm text-muted-foreground">{inq.email}{inq.phone ? ` · ${inq.phone}` : ""}</p>
                          {inq.subject && <p className="text-sm font-medium mt-1">{inq.subject}</p>}
                          <p className="text-sm mt-1">{inq.message}</p>
                          <p className="text-xs text-muted-foreground mt-2">{new Date(inq.created_at).toLocaleString()}</p>
                        </div>
                        <Button size="icon" variant="ghost" className="text-destructive shrink-0" onClick={async () => {
                          await supabase.from("contact_inquiries").delete().eq("id", inq.id);
                          toast.success("Inquiry deleted"); fetchData();
                        }}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      case "settings":
        return (
          <div>
            <h2 className="text-2xl font-bold font-serif mb-6">Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2"><Globe className="h-5 w-5 text-secondary" /> General Settings</h3>
                  <div className="space-y-3">
                    <div><Label>Site Name</Label><Input value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} /></div>
                    <div><Label>Phone</Label><Input value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} /></div>
                    <div><Label>Email</Label><Input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} /></div>
                    <div><Label>Address</Label><Textarea value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} /></div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2"><Globe className="h-5 w-5 text-secondary" /> Social Media</h3>
                  <div className="space-y-3">
                    <div><Label>Facebook URL</Label><Input value={settings.facebook} onChange={(e) => setSettings({ ...settings, facebook: e.target.value })} /></div>
                    <div><Label>Instagram URL</Label><Input value={settings.instagram} onChange={(e) => setSettings({ ...settings, instagram: e.target.value })} /></div>
                    <div><Label>YouTube URL</Label><Input value={settings.youtube} onChange={(e) => setSettings({ ...settings, youtube: e.target.value })} /></div>
                    <div><Label>WhatsApp Number</Label><Input value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} /></div>
                  </div>
                </CardContent>
              </Card>
              <Card className="lg:col-span-2">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg">Feature Controls</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div><p className="font-medium text-sm">Resort Booking</p><p className="text-xs text-muted-foreground">Allow resort bookings</p></div>
                      <Switch checked={settings.enableBooking} onCheckedChange={(v) => setSettings({ ...settings, enableBooking: v })} />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div><p className="font-medium text-sm">Agro Orders</p><p className="text-xs text-muted-foreground">Allow agro e-commerce</p></div>
                      <Switch checked={settings.enableOrders} onCheckedChange={(v) => setSettings({ ...settings, enableOrders: v })} />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div><p className="font-medium text-sm">Maintenance Mode</p><p className="text-xs text-muted-foreground">Show maintenance page</p></div>
                      <Switch checked={settings.maintenanceMode} onCheckedChange={(v) => setSettings({ ...settings, maintenanceMode: v })} />
                    </div>
                  </div>
                  <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => toast.success("Settings saved!")}>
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
      <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} collapsed={sidebarCollapsed} onCollapsedChange={setSidebarCollapsed} />
      <div className={cn("transition-all duration-300 p-6", sidebarCollapsed ? "ml-16" : "ml-60")}>
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;
