import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useBookings } from "@/contexts/BookingContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const paymentMethods = [
  { id: "bkash" as const, name: "bKash", color: "bg-pink-500" },
  { id: "nagad" as const, name: "Nagad", color: "bg-orange-500" },
  { id: "cod" as const, name: "Cash on Delivery", color: "bg-muted" },
];

const Checkout = () => {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const { addOrder } = useBookings();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [delivery, setDelivery] = useState<"pickup" | "delivery">("delivery");
  const [payment, setPayment] = useState<"bkash" | "nagad" | "cod">("cod");

  if (items.length === 0) {
    navigate("/agro/cart");
    return null;
  }

  const handleOrder = () => {
    if (!name || !phone || (delivery === "delivery" && !address)) {
      toast.error("Please fill all required fields");
      return;
    }
    addOrder({
      id: `ORD-${Date.now()}`,
      items: [...items],
      customerName: name,
      phone,
      address,
      deliveryOption: delivery,
      paymentMethod: payment,
      totalPrice: total,
      status: "pending",
      createdAt: new Date().toISOString(),
    });
    clearCart();
    toast.success("Order placed successfully!");
    navigate("/agro/order-confirmation");
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold font-serif mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Info */}
            <Card>
              <CardContent className="p-6 space-y-3">
                <h3 className="font-semibold text-lg">Customer Information</h3>
                <Input placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} />
                <Input placeholder="Phone Number *" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <Input placeholder="Email (optional)" />
              </CardContent>
            </Card>

            {/* Delivery */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Delivery Option</h3>
                <div className="flex gap-3">
                  {(["pickup", "delivery"] as const).map((d) => (
                    <Button key={d} variant={delivery === d ? "default" : "outline"} onClick={() => setDelivery(d)}
                      className={delivery === d ? "bg-secondary text-secondary-foreground" : ""}>
                      {d === "pickup" ? "🏪 Self Pickup" : "🚚 Home Delivery"}
                    </Button>
                  ))}
                </div>
                {delivery === "delivery" && (
                  <Input className="mt-3" placeholder="Delivery Address *" value={address} onChange={(e) => setAddress(e.target.value)} />
                )}
              </CardContent>
            </Card>

            {/* Payment */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Payment Method</h3>
                <div className="grid grid-cols-3 gap-3">
                  {paymentMethods.map((pm) => (
                    <button
                      key={pm.id}
                      onClick={() => setPayment(pm.id)}
                      className={cn(
                        "p-4 rounded-lg border-2 text-center font-medium text-sm transition-all",
                        payment === pm.id ? "border-secondary bg-secondary/10" : "border-border hover:border-secondary/50"
                      )}
                    >
                      {pm.name}
                    </button>
                  ))}
                </div>
                {payment !== "cod" && (
                  <div className="mt-4 p-4 bg-muted rounded-lg text-sm text-muted-foreground">
                    <p>Send payment to: <strong>01XXX-XXXXXX</strong></p>
                    <p>Reference: Your phone number</p>
                    <Input className="mt-2" placeholder="Transaction ID" />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Summary */}
          <Card className="h-fit sticky top-24">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm mb-2">
                  <span>{item.product.name} × {item.quantity}</span>
                  <span>৳{(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t pt-3 mt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-secondary">৳{total.toLocaleString()}</span>
              </div>
              <Button onClick={handleOrder} className="w-full mt-4 bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg">
                Place Order
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
