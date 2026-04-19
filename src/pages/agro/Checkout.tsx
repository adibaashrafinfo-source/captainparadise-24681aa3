import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

const paymentMethods = [
  { id: "bkash" as const, name: "bKash" },
  { id: "nagad" as const, name: "Nagad" },
  { id: "cod" as const, name: "Cash on Delivery" },
];

const checkoutSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name").max(100, "Name must be under 100 characters"),
    email: z.string().trim().email("Please enter a valid email address").max(255, "Email must be under 255 characters"),
    phone: z.string().trim().min(7, "Please enter a valid phone number").max(20, "Phone number is too long"),
    alternatePhone: z.string().trim().max(20, "Alternate phone number is too long").optional().or(z.literal("")),
    delivery: z.enum(["pickup", "delivery"]),
    payment: z.enum(["bkash", "nagad", "cod"]),
    addressLine: z.string().trim().max(255, "Address must be under 255 characters").optional().or(z.literal("")),
    area: z.string().trim().max(120, "Area must be under 120 characters").optional().or(z.literal("")),
    city: z.string().trim().max(120, "City must be under 120 characters").optional().or(z.literal("")),
    postalCode: z.string().trim().max(20, "Postal code is too long").optional().or(z.literal("")),
    notes: z.string().trim().max(500, "Order notes must be under 500 characters").optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.delivery === "delivery") {
      if (!data.addressLine) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["addressLine"], message: "Please enter your delivery address" });
      }
      if (!data.city) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["city"], message: "Please enter your city or district" });
      }
    }
  });

const Checkout = () => {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    alternatePhone: "",
    addressLine: "",
    area: "",
    city: "",
    postalCode: "",
    notes: "",
    delivery: "delivery" as "pickup" | "delivery",
    payment: "cod" as "bkash" | "nagad" | "cod",
  });

  useEffect(() => {
    if (items.length === 0 && !orderPlaced) {
      navigate("/agro/cart");
    }
  }, [items.length, orderPlaced, navigate]);

  if (items.length === 0 && !orderPlaced) {
    return null;
  }

  const handleOrder = async () => {
    const parsed = checkoutSchema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || "Please review your checkout information");
      return;
    }

    setSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("create-order", {
        body: {
          customerName: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone,
          alternatePhone: parsed.data.alternatePhone,
          delivery: parsed.data.delivery,
          payment: parsed.data.payment,
          addressLine: parsed.data.addressLine,
          area: parsed.data.area,
          city: parsed.data.city,
          postalCode: parsed.data.postalCode,
          notes: parsed.data.notes,
          items: items.map((item) => ({
            product_id: item.product.id,
            product_name: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
          })),
        },
      });

      if (error) {
        throw new Error(error.message || "Failed to place order");
      }

      const order = data?.order;
      if (!order?.id) {
        throw new Error("Order could not be created");
      }

      setOrderPlaced(true);
      clearCart();
      toast.success("Order placed successfully!");
      navigate(`/agro/order-confirmation/${order.id}`, {
        replace: true,
        state: { order },
      });
    } catch (err: any) {
      toast.error(err?.message || "Failed to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold font-serif mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">Customer Information</h3>
                  <p className="text-sm text-muted-foreground">Enter complete customer details for order confirmation and delivery.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
                  </div>
                  <div>
                    <Label htmlFor="alternatePhone">Alternate Phone</Label>
                    <Input id="alternatePhone" value={form.alternatePhone} onChange={(e) => setForm((prev) => ({ ...prev, alternatePhone: e.target.value }))} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">Delivery Information</h3>
                  <p className="text-sm text-muted-foreground">Choose how you want to receive your order.</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {(["pickup", "delivery"] as const).map((option) => (
                    <Button
                      key={option}
                      type="button"
                      variant={form.delivery === option ? "default" : "outline"}
                      onClick={() => setForm((prev) => ({ ...prev, delivery: option }))}
                      className={form.delivery === option ? "bg-secondary text-secondary-foreground" : ""}
                    >
                      {option === "pickup" ? "🏪 Self Pickup" : "🚚 Home Delivery"}
                    </Button>
                  ))}
                </div>

                {form.delivery === "delivery" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <Label htmlFor="addressLine">Address Line *</Label>
                      <Textarea id="addressLine" rows={3} value={form.addressLine} onChange={(e) => setForm((prev) => ({ ...prev, addressLine: e.target.value }))} />
                    </div>
                    <div>
                      <Label htmlFor="area">Area / Locality</Label>
                      <Input id="area" value={form.area} onChange={(e) => setForm((prev) => ({ ...prev, area: e.target.value }))} />
                    </div>
                    <div>
                      <Label htmlFor="city">City / District *</Label>
                      <Input id="city" value={form.city} onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))} />
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code</Label>
                      <Input id="postalCode" value={form.postalCode} onChange={(e) => setForm((prev) => ({ ...prev, postalCode: e.target.value }))} />
                    </div>
                  </div>
                )}

                <div>
                  <Label htmlFor="notes">Order Notes</Label>
                  <Textarea id="notes" rows={3} placeholder="Optional delivery instructions or special notes" value={form.notes} onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Payment Method</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {paymentMethods.map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, payment: pm.id }))}
                      className={cn(
                        "p-4 rounded-lg border-2 text-center font-medium text-sm transition-all",
                        form.payment === pm.id ? "border-secondary bg-secondary/10" : "border-border hover:border-secondary/50"
                      )}
                    >
                      {pm.name}
                    </button>
                  ))}
                </div>
                {form.payment !== "cod" && (
                  <div className="mt-4 p-4 bg-muted rounded-lg text-sm text-muted-foreground space-y-2">
                    <p>Send payment to: <strong>01XXX-XXXXXX</strong></p>
                    <p>Reference: Your phone number</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="h-fit sticky top-24">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm mb-2 gap-3">
                  <span>{item.product.name} × {item.quantity}</span>
                  <span>৳{(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t pt-3 mt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-secondary">৳{total.toLocaleString()}</span>
              </div>
              <Button onClick={handleOrder} disabled={submitting} className="w-full mt-4 bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg">
                {submitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Placing Order...</> : "Place Order"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
