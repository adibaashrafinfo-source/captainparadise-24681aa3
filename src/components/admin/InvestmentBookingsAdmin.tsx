import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2, Trash2, Coins } from "lucide-react";

interface InvBooking {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  share_count: number;
  total_amount: number;
  note: string | null;
  status: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  contacted: "bg-blue-100 text-blue-800",
  confirmed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

const InvestmentBookingsAdmin = () => {
  const [items, setItems] = useState<InvBooking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("investment_bookings").select("*").order("created_at", { ascending: false });
    if (error) toast.error("লোড করতে সমস্যা");
    setItems((data as InvBooking[]) || []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("investment_bookings").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    setItems((p) => p.map((i) => i.id === id ? { ...i, status } : i));
    toast.success("আপডেট হয়েছে");
  };

  const remove = async (id: string) => {
    if (!confirm("ডিলিট করবেন?")) return;
    const { error } = await supabase.from("investment_bookings").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setItems((p) => p.filter((i) => i.id !== id));
    toast.success("ডিলিট হয়েছে");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold font-serif mb-6 flex items-center gap-2">
        <Coins className="h-6 w-6 text-secondary" /> Kingdom Investment Bookings ({items.length})
      </h2>
      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin" /></div>
      ) : items.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-muted-foreground">কোনো বিনিয়োগ অনুরোধ নেই।</CardContent></Card>
      ) : (
        <div className="space-y-3">
          {items.map((b) => (
            <Card key={b.id}>
              <CardContent className="p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <p className="font-semibold">{b.name}</p>
                      <Badge className={statusColors[b.status] || ""}>{b.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">📞 {b.phone}{b.email && ` • ✉️ ${b.email}`}</p>
                    <p className="text-sm mt-1">শেয়ার: <span className="font-semibold">{b.share_count}</span> • মোট: <span className="font-bold text-secondary">৳{b.total_amount.toLocaleString()}</span></p>
                    {b.note && <p className="text-xs text-muted-foreground mt-1 italic">"{b.note}"</p>}
                    <p className="text-xs text-muted-foreground mt-1">{new Date(b.created_at).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select value={b.status} onValueChange={(v) => updateStatus(b.id, v)}>
                      <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="contacted">Contacted</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button size="icon" variant="outline" onClick={() => remove(b.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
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
};

export default InvestmentBookingsAdmin;
