import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Loader2, Package } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface OrderDetail {
  id: string;
  customer_name: string;
  phone: string;
  address: string | null;
  delivery_option: string;
  payment_method: string;
  total_price: number;
  status: string;
  created_at: string;
  email?: string;
  alternate_phone?: string;
  address_line?: string;
  area?: string;
  city?: string;
  postal_code?: string;
  notes?: string;
  order_items: {
    id: string;
    product_name: string;
    price: number;
    quantity: number;
  }[];
}

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const orderFromState = (location.state as { order?: OrderDetail } | null)?.order ?? null;
  const [order, setOrder] = useState<OrderDetail | null>(orderFromState);
  const [loading, setLoading] = useState(Boolean(orderId && !orderFromState));

  useEffect(() => {
    if (!orderId || orderFromState) {
      setLoading(false);
      return;
    }

    supabase
      .from("orders")
      .select("*, order_items(*)")
      .eq("id", orderId)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setOrder(data as unknown as OrderDetail);
        setLoading(false);
      });
  }, [orderId, orderFromState]);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <CheckCircle className="h-20 w-20 text-secondary mx-auto mb-4" />
          <h1 className="text-3xl font-bold font-serif mb-2">Thank You! Your Order Has Been Placed</h1>
          <p className="text-muted-foreground">
            We have received your order and will contact you shortly with the next steps.
          </p>
        </div>

        {order ? (
          <Card className="mb-6">
            <CardContent className="p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-secondary" />
                  <h3 className="font-semibold text-lg">Order Details</h3>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">{order.status}</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Order ID</p>
                  <p className="font-mono font-medium text-xs break-all">{order.id}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{new Date(order.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Customer Name</p>
                  <p className="font-medium">{order.customer_name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p className="font-medium">{order.phone}</p>
                </div>
                {order.email && (
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium break-all">{order.email}</p>
                  </div>
                )}
                {order.alternate_phone && (
                  <div>
                    <p className="text-muted-foreground">Alternate Phone</p>
                    <p className="font-medium">{order.alternate_phone}</p>
                  </div>
                )}
                <div>
                  <p className="text-muted-foreground">Delivery</p>
                  <p className="font-medium">{order.delivery_option === "delivery" ? "🚚 Home Delivery" : "🏪 Self Pickup"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Payment</p>
                  <p className="font-medium uppercase">{order.payment_method}</p>
                </div>
                {(order.address_line || order.address) && (
                  <div className="md:col-span-2">
                    <p className="text-muted-foreground">Address</p>
                    <p className="font-medium">{order.address_line || order.address}</p>
                    {(order.area || order.city || order.postal_code) && (
                      <p className="text-muted-foreground mt-1">{[order.area, order.city, order.postal_code].filter(Boolean).join(", ")}</p>
                    )}
                  </div>
                )}
                {order.notes && (
                  <div className="md:col-span-2">
                    <p className="text-muted-foreground">Order Notes</p>
                    <p className="font-medium">{order.notes}</p>
                  </div>
                )}
              </div>

              <div className="border-t pt-4">
                <p className="font-semibold mb-2">Items</p>
                <div className="space-y-2">
                  {order.order_items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm gap-3">
                      <span>{item.product_name} × {item.quantity}</span>
                      <span className="font-medium">৳{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t mt-3 pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-secondary">৳{order.total_price.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-6">
            <CardContent className="p-6 text-center space-y-2">
              <p className="font-semibold">Your order reference is ready</p>
              {orderId && <p className="font-mono text-sm break-all">{orderId}</p>}
              <p className="text-sm text-muted-foreground">Please save this order ID for future support or tracking.</p>
            </CardContent>
          </Card>
        )}

        <div className="flex flex-wrap gap-4 justify-center">
          <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <Link to="/agro">Continue Shopping</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/agro/track">Track Order</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/">Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
