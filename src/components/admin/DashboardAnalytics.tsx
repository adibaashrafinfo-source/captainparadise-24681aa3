import { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Package,
  Building2, Trees, ClipboardList, Mail, Briefcase, Plus, RefreshCw, Download, ArrowUpRight
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

interface Props {
  units: any[];
  packages: any[];
  products: any[];
  orders: any[];
  bookings: any[];
  blogPosts: any[];
  jobApplications: any[];
  contactInquiries: any[];
  onTabChange: (tab: string) => void;
  onRefresh: () => void;
}

const fmtBDT = (n: number) => `৳${(n || 0).toLocaleString()}`;

const DashboardAnalytics = ({
  units, packages, products, orders, bookings,
  blogPosts, jobApplications, contactInquiries,
  onTabChange, onRefresh,
}: Props) => {
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((s, o) => s + Number(o.total_price || 0), 0);
    const bookingRevenue = bookings.reduce((s, b) => s + Number(b.total_price || 0), 0);
    const pendingOrders = orders.filter((o) => o.status === "pending").length;
    const pendingBookings = bookings.filter((b) => b.status === "pending").length;

    // last 30 days vs previous 30 days
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;
    const last30 = orders.filter((o) => now - new Date(o.created_at).getTime() < 30 * day);
    const prev30 = orders.filter((o) => {
      const d = now - new Date(o.created_at).getTime();
      return d >= 30 * day && d < 60 * day;
    });
    const lastRev = last30.reduce((s, o) => s + Number(o.total_price || 0), 0);
    const prevRev = prev30.reduce((s, o) => s + Number(o.total_price || 0), 0);
    const revGrowth = prevRev === 0 ? (lastRev > 0 ? 100 : 0) : ((lastRev - prevRev) / prevRev) * 100;
    const orderGrowth = prev30.length === 0 ? (last30.length > 0 ? 100 : 0)
      : ((last30.length - prev30.length) / prev30.length) * 100;

    return { totalRevenue, bookingRevenue, pendingOrders, pendingBookings, revGrowth, orderGrowth, last30Count: last30.length };
  }, [orders, bookings]);

  // Last 7 days revenue chart
  const revenueData = useMemo(() => {
    const days: { date: string; orders: number; bookings: number }[] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const next = new Date(d);
      next.setDate(next.getDate() + 1);
      const oRev = orders.filter((o) => {
        const t = new Date(o.created_at).getTime();
        return t >= d.getTime() && t < next.getTime();
      }).reduce((s, o) => s + Number(o.total_price || 0), 0);
      const bRev = bookings.filter((b) => {
        const t = new Date(b.created_at).getTime();
        return t >= d.getTime() && t < next.getTime();
      }).reduce((s, b) => s + Number(b.total_price || 0), 0);
      days.push({
        date: d.toLocaleDateString("en-US", { weekday: "short" }),
        orders: oRev,
        bookings: bRev,
      });
    }
    return days;
  }, [orders, bookings]);

  // Order status distribution
  const statusData = useMemo(() => {
    const counts: Record<string, number> = {};
    orders.forEach((o) => { counts[o.status] = (counts[o.status] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [orders]);

  // Product category breakdown
  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [products]);

  const STATUS_COLORS = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--accent))", "hsl(var(--muted-foreground))", "hsl(var(--destructive))"];

  const exportCSV = () => {
    const rows = [
      ["Type", "Customer", "Item", "Amount", "Status", "Date"],
      ...orders.map((o) => ["Order", o.customer_name, "Agro Order", o.total_price, o.status, new Date(o.created_at).toLocaleString()]),
      ...bookings.map((b) => [b.type, b.guest_name, b.item_name, b.total_price, b.status, new Date(b.created_at).toLocaleString()]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dashboard-export-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const kpis = [
    {
      label: "Total Revenue", value: fmtBDT(stats.totalRevenue), icon: DollarSign,
      growth: stats.revGrowth, gradient: "from-primary to-primary/70",
    },
    {
      label: "Orders (30d)", value: stats.last30Count, icon: ShoppingBag,
      growth: stats.orderGrowth, gradient: "from-secondary to-secondary/70",
    },
    {
      label: "Booking Revenue", value: fmtBDT(stats.bookingRevenue), icon: Building2,
      sub: `${bookings.length} bookings`, gradient: "from-accent to-accent/70",
    },
    {
      label: "Pending Actions", value: stats.pendingOrders + stats.pendingBookings, icon: ClipboardList,
      sub: `${stats.pendingOrders} orders, ${stats.pendingBookings} bookings`,
      gradient: "from-destructive to-destructive/70",
    },
  ];

  const quickActions = [
    { label: "Add Property Unit", icon: Building2, tab: "units" },
    { label: "Add Resort Package", icon: Trees, tab: "packages" },
    { label: "Add Agro Product", icon: Package, tab: "products" },
    { label: "New Blog Post", icon: Plus, tab: "blog" },
    { label: "Job Listings", icon: Briefcase, tab: "careers" },
    { label: "Contact Inquiries", icon: Mail, tab: "contact-inquiries" },
  ];

  return (
    <div className="space-y-6">
      {/* Header with actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold font-serif tracking-tight">Welcome back 👋</h2>
          <p className="text-sm text-muted-foreground">Here's a snapshot of Captain Group today</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onRefresh}>
            <RefreshCw className="h-4 w-4 mr-2" /> Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={exportCSV}>
            <Download className="h-4 w-4 mr-2" /> Export CSV
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <Card key={k.label} className="overflow-hidden border-0 shadow-md hover:shadow-xl transition-all">
            <CardContent className="p-0">
              <div className={`bg-gradient-to-br ${k.gradient} p-5 text-primary-foreground`}>
                <div className="flex items-start justify-between">
                  <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                    <k.icon className="h-5 w-5" />
                  </div>
                  {typeof k.growth === "number" && (
                    <div className="flex items-center gap-1 text-xs bg-white/20 backdrop-blur rounded-full px-2 py-1">
                      {k.growth >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {Math.abs(k.growth).toFixed(1)}%
                    </div>
                  )}
                </div>
                <p className="text-3xl font-bold mt-4">{k.value}</p>
                <p className="text-xs opacity-90 mt-1">{k.label}</p>
                {k.sub && <p className="text-[10px] opacity-75 mt-0.5">{k.sub}</p>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-5">
          <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Quick Actions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickActions.map((a) => (
              <button
                key={a.label}
                onClick={() => onTabChange(a.tab)}
                className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center transition-colors">
                  <a.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-center">{a.label}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 border-0 shadow-md">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold">Revenue – Last 7 Days</h3>
                <p className="text-xs text-muted-foreground">Orders + Bookings</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="bkGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: 8 }}
                  formatter={(v: number) => fmtBDT(v)}
                />
                <Legend />
                <Area type="monotone" dataKey="orders" stroke="hsl(var(--primary))" fill="url(#ordGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="bookings" stroke="hsl(var(--secondary))" fill="url(#bkGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="p-5">
            <h3 className="font-semibold mb-1">Order Status</h3>
            <p className="text-xs text-muted-foreground mb-4">Distribution by status</p>
            {statusData.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-12">No orders yet</p>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={3}>
                    {statusData.map((_, i) => (
                      <Cell key={i} fill={STATUS_COLORS[i % STATUS_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Inventory + category */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="border-0 shadow-md">
          <CardContent className="p-5">
            <h3 className="font-semibold mb-1">Inventory</h3>
            <p className="text-xs text-muted-foreground mb-4">Live counts across catalog</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={[
                { name: "Property", value: units.length },
                { name: "Resort", value: packages.length },
                { name: "Agro", value: products.length },
                { name: "Blog", value: blogPosts.length },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-0 shadow-md">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold">Recent Activity</h3>
                <p className="text-xs text-muted-foreground">Latest 5 orders & bookings</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => onTabChange("agro-orders")}>
                View all <ArrowUpRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <div className="space-y-2">
              {[...orders.slice(0, 3).map((o) => ({ ...o, _kind: "Order", _label: o.customer_name, _sub: `Agro • ${fmtBDT(o.total_price)}` })),
                ...bookings.slice(0, 2).map((b) => ({ ...b, _kind: "Booking", _label: b.guest_name, _sub: `${b.item_name} • ${fmtBDT(b.total_price)}` }))]
                .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                .slice(0, 5)
                .map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/40 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                        {item._kind === "Order" ? <ShoppingBag className="h-4 w-4 text-primary" /> : <Users className="h-4 w-4 text-primary" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{item._label}</p>
                        <p className="text-xs text-muted-foreground">{item._sub}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{new Date(item.created_at).toLocaleDateString()}</p>
                      <span className="text-[10px] uppercase tracking-wider text-primary font-semibold">{item.status}</span>
                    </div>
                  </div>
                ))}
              {orders.length === 0 && bookings.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">No activity yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mini stats footer */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Job Applications", value: jobApplications.length, icon: Briefcase },
          { label: "Contact Inquiries", value: contactInquiries.length, icon: Mail },
          { label: "Blog Posts", value: blogPosts.length, icon: Plus },
          { label: "Total Customers", value: new Set([...orders.map((o) => o.phone), ...bookings.map((b) => b.phone)]).size, icon: Users },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:shadow-md transition-shadow">
            <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center">
              <s.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-lg font-bold">{s.value}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{s.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardAnalytics;
