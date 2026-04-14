import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Loader2, Package, Truck, CheckCircle, Clock, XCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const statusConfig: Record<string, { label: string; icon: any; color: string }> = {
  pending: { label: "অপেক্ষমাণ", icon: Clock, color: "bg-yellow-100 text-yellow-800" },
  processing: { label: "প্রসেসিং", icon: Package, color: "bg-blue-100 text-blue-800" },
  shipped: { label: "শিপড", icon: Truck, color: "bg-purple-100 text-purple-800" },
  delivered: { label: "ডেলিভার্ড", icon: CheckCircle, color: "bg-green-100 text-green-800" },
  cancelled: { label: "বাতিল", icon: XCircle, color: "bg-red-100 text-red-800" },
};

interface OrderResult {
  id: string;
  customer_name: string;
  phone: string;
  address: string | null;
  delivery_option: string;
  payment_method: string;
  total_price: number;
  status: string;
  created_at: string;
  order_items: { id: string; product_name: string; price: number; quantity: number }[];
}

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<OrderResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!orderId.trim() && !phone.trim()) return;
    setLoading(true);
    setSearched(true);
    setOrder(null);

    let query = supabase.from("orders").select("*, order_items(*)");
    if (orderId.trim()) query = query.eq("id", orderId.trim());
    else query = query.eq("phone", phone.trim()).order("created_at", { ascending: false }).limit(1);

    const { data } = await query.maybeSingle();
    if (data) setOrder(data as unknown as OrderResult);
    setLoading(false);
  };

  const status = order ? statusConfig[order.status] || statusConfig.pending : null;
  const StatusIcon = status?.icon || Clock;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Package className="h-12 w-12 text-secondary mx-auto mb-3" />
          <h1 className="text-3xl font-bold font-serif mb-2">অর্ডার ট্র্যাকিং</h1>
          <p className="text-muted-foreground">আপনার অর্ডার ID অথবা ফোন নম্বর দিয়ে অর্ডারের স্ট্যাটাস দেখুন</p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="space-y-3">
              <Input
                placeholder="অর্ডার ID লিখুন"
                value={orderId}
                onChange={(e) => { setOrderId(e.target.value); setPhone(""); }}
                className="text-center font-mono"
              />
              <div className="text-center text-sm text-muted-foreground">অথবা</div>
              <Input
                placeholder="ফোন নম্বর দিন"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setOrderId(""); }}
                className="text-center"
              />
              <Button onClick={handleSearch} disabled={loading} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg">
                {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Search className="h-4 w-4 mr-2" />}
                অর্ডার খুঁজুন
              </Button>
            </div>
          </CardContent>
        </Card>

        {searched && !loading && !order && (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              <XCircle className="h-12 w-12 mx-auto mb-3 text-destructive/50" />
              <p className="font-medium">কোনো অর্ডার পাওয়া যায়নি</p>
              <p className="text-sm mt-1">অনুগ্রহ করে সঠিক অর্ডার ID অথবা ফোন নম্বর দিন</p>
            </CardContent>
          </Card>
        )}

        {order && status && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">অর্ডার ডিটেইলস</h3>
                <Badge className={status.color}>
                  <StatusIcon className="h-3 w-3 mr-1" />
                  {status.label}
                </Badge>
              </div>

              {/* Progress bar */}
              <div className="flex items-center gap-1">
                {["pending", "processing", "shipped", "delivered"].map((s, i) => {
                  const steps = ["pending", "processing", "shipped", "delivered"];
                  const currentIdx = steps.indexOf(order.status);
                  const active = i <= currentIdx && order.status !== "cancelled";
                  return (
                    <div key={s} className={`h-2 flex-1 rounded-full transition-colors ${active ? "bg-secondary" : "bg-muted"}`} />
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">অর্ডার ID</p>
                  <p className="font-mono font-medium text-xs break-all">{order.id}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">তারিখ</p>
                  <p className="font-medium">{new Date(order.created_at).toLocaleDateString("bn-BD", { year: "numeric", month: "long", day: "numeric" })}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">নাম</p>
                  <p className="font-medium">{order.customer_name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">ডেলিভারি</p>
                  <p className="font-medium">{order.delivery_option === "delivery" ? "🚚 হোম ডেলিভারি" : "🏪 সেলফ পিকআপ"}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="font-semibold mb-2">পণ্য তালিকা</p>
                {order.order_items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm mb-1">
                    <span>{item.product_name} × {item.quantity}</span>
                    <span>৳{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div className="border-t mt-2 pt-2 flex justify-between font-bold text-lg">
                  <span>মোট</span>
                  <span className="text-secondary">৳{order.total_price.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="text-center mt-6">
          <Button asChild variant="outline"><Link to="/agro">🛒 Agro Shop এ যান</Link></Button>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
