import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const OrderConfirmation = () => (
  <div className="min-h-screen pt-24 pb-16 flex flex-col items-center justify-center px-4">
    <CheckCircle className="h-20 w-20 text-secondary mb-6" />
    <h1 className="text-3xl font-bold font-serif mb-2">Order Placed Successfully!</h1>
    <p className="text-muted-foreground text-center max-w-md mb-8">
      Thank you for your order! We'll contact you shortly to confirm the details and arrange delivery.
    </p>
    <div className="flex gap-4">
      <Button asChild><Link to="/agro">Continue Shopping</Link></Button>
      <Button asChild variant="outline"><Link to="/">Go Home</Link></Button>
    </div>
  </div>
);

export default OrderConfirmation;
