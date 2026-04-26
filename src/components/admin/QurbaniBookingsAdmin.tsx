import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import {
  Beef, Users, User, Wallet, Trash2, Download, Search, RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface QurbaniBooking {
  id: string;
  name: string;
  mobile: string;
  address: string;
  type: "solo" | "shared";
  price_per_share: number | null;
  share_count: number | null;
  total_price: number | null;
  budget: string | null;
  processing_option: string | null;
  note: string | null;
  status: "pending" | "confirmed" | "cancelled";
  created_at: string;
}

const statusBadge: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
  confirmed: "bg-green-100 text-green-800 hover:bg-green-200",
  cancelled: "bg-red-100 text-red-800 hover:bg-red-200",
};

const fmt = (n: number) => `৳ ${n.toLocaleString("en-IN")}`;

const QurbaniBookingsAdmin = () => {
  const [rows, setRows] = useState<QurbaniBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const fetchRows = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("qurbani_bookings")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setRows((data || []) as QurbaniBooking[]);
    setLoading(false);
  };

  useEffect(() => { fetchRows(); }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (typeFilter !== "all" && r.type !== typeFilter) return false;
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (q && !r.name.toLowerCase().includes(q) && !r.mobile.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [rows, search, typeFilter, statusFilter]);

  const stats = useMemo(() => {
    const solo = rows.filter((r) => r.type === "solo").length;
    const shared = rows.filter((r) => r.type === "shared").length;
    const revenue = rows.reduce((sum, r) => sum + (Number(r.total_price) || 0), 0);
    return { total: rows.length, solo, shared, revenue };
  }, [rows]);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from("qurbani_bookings")
      .update({ status })
      .eq("id", id);
    if (error) { toast.error(error.message); return; }
    setRows((prev) => prev.map((r) => r.id === id ? { ...r, status: status as any } : r));
    toast.success("স্ট্যাটাস আপডেট হয়েছে");
  };

  const deleteRow = async (id: string) => {
    const { error } = await supabase.from("qurbani_bookings").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    setRows((prev) => prev.filter((r) => r.id !== id));
    toast.success("বুকিং ডিলিট হয়েছে");
  };

  const exportCsv = () => {
    if (!filtered.length) { toast.error("কোনো ডাটা নেই"); return; }
    const headers = [
      "#", "Name", "Mobile", "Address", "Type",
      "Price/Share", "Shares", "Total/Budget", "Processing", "Note",
      "Status", "Created At",
    ];
    const lines = filtered.map((r, i) => [
      i + 1, r.name, r.mobile, r.address.replace(/\n/g, " "), r.type,
      r.price_per_share ?? "", r.share_count ?? "",
      r.total_price ?? r.budget ?? "", r.processing_option ?? "",
      (r.note ?? "").replace(/\n/g, " "), r.status,
      new Date(r.created_at).toLocaleString(),
    ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
    const csv = [headers.join(","), ...lines].join("\n");
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `qurbani-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const StatCard = ({ icon: Icon, label, value, color }: any) => (
    <Card>
      <CardContent className="p-4 flex items-center gap-4">
        <div className={cn("h-12 w-12 rounded-lg flex items-center justify-center", color)}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h2 className="text-2xl font-bold font-serif">কোরবানী বুকিং ({rows.length})</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchRows} disabled={loading}>
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} /> Refresh
          </Button>
          <Button size="sm" onClick={exportCsv}>
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Beef} label="মোট বুকিং" value={stats.total} color="bg-primary/10 text-primary" />
        <StatCard icon={User} label="একা কোরবানী" value={stats.solo} color="bg-green-100 text-green-700" />
        <StatCard icon={Users} label="ভাগে কোরবানী" value={stats.shared} color="bg-blue-100 text-blue-700" />
        <StatCard icon={Wallet} label="মোট আনুমানিক আয়" value={fmt(stats.revenue)} color="bg-secondary/15 text-secondary-foreground" />
      </div>

      {/* Filters */}
      <Card className="mb-4">
        <CardContent className="p-4 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="নাম বা মোবাইল নম্বর দিয়ে খুঁজুন"
              className="pl-9"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">সব ধরন</SelectItem>
              <SelectItem value="solo">একা</SelectItem>
              <SelectItem value="shared">ভাগে</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">সব স্ট্যাটাস</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">
              {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">কোনো বুকিং নেই।</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>নাম</TableHead>
                    <TableHead>মোবাইল</TableHead>
                    <TableHead className="max-w-[180px]">ঠিকানা</TableHead>
                    <TableHead>ধরন</TableHead>
                    <TableHead>ভাগের মূল্য</TableHead>
                    <TableHead>ভাগ</TableHead>
                    <TableHead>মোট / বাজেট</TableHead>
                    <TableHead>প্রসেসিং</TableHead>
                    <TableHead className="max-w-[160px]">নোট</TableHead>
                    <TableHead>তারিখ</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((r, i) => (
                    <TableRow key={r.id}>
                      <TableCell className="text-muted-foreground">{i + 1}</TableCell>
                      <TableCell className="font-medium">{r.name}</TableCell>
                      <TableCell className="font-mono text-xs">{r.mobile}</TableCell>
                      <TableCell className="max-w-[180px] truncate" title={r.address}>{r.address}</TableCell>
                      <TableCell>
                        <Badge className={cn("text-xs", r.type === "solo" ? "bg-green-100 text-green-800 hover:bg-green-200" : "bg-blue-100 text-blue-800 hover:bg-blue-200")}>
                          {r.type === "solo" ? "একা" : "ভাগে"}
                        </Badge>
                      </TableCell>
                      <TableCell>{r.price_per_share ? fmt(Number(r.price_per_share)) : "—"}</TableCell>
                      <TableCell>{r.share_count ?? "—"}</TableCell>
                      <TableCell className="font-semibold">
                        {r.total_price ? fmt(Number(r.total_price)) : (r.budget || "—")}
                      </TableCell>
                      <TableCell className="text-xs">
                        {r.processing_option === "self" ? "নিজে" : r.processing_option === "service" ? "সার্ভিস" : "—"}
                      </TableCell>
                      <TableCell className="max-w-[160px] truncate text-xs text-muted-foreground" title={r.note ?? ""}>
                        {r.note || "—"}
                      </TableCell>
                      <TableCell className="text-xs whitespace-nowrap">
                        {new Date(r.created_at).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" })}
                      </TableCell>
                      <TableCell>
                        <Select value={r.status} onValueChange={(v) => updateStatus(r.id, v)}>
                          <SelectTrigger className={cn("h-8 w-[130px] text-xs border-0", statusBadge[r.status])}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>বুকিং ডিলিট করবেন?</AlertDialogTitle>
                              <AlertDialogDescription>
                                {r.name} এর বুকিং স্থায়ীভাবে মুছে যাবে। এটি ফিরিয়ে আনা যাবে না।
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>বাতিল</AlertDialogCancel>
                              <AlertDialogAction onClick={() => deleteRow(r.id)} className="bg-destructive hover:bg-destructive/90">
                                ডিলিট
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default QurbaniBookingsAdmin;
