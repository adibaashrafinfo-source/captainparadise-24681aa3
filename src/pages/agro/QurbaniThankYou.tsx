import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Home, ShoppingBag, Phone } from "lucide-react";

const QurbaniThankYou = () => {
  const location = useLocation();
  const state = (location.state || {}) as { name?: string; type?: string; total?: number | null };

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-b from-background to-muted/30">
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-2xl">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
            <Card className="p-8 md:p-12 text-center rounded-3xl border-2 border-primary/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary to-primary" />

              <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-secondary/30 to-primary/20 mb-6"
              >
                <CheckCircle2 className="h-14 w-14 text-secondary" strokeWidth={2.2} />
              </motion.div>

              <h1 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-3">
                ধন্যবাদ{state.name ? `, ${state.name}!` : "!"}
              </h1>
              <p className="text-muted-foreground mb-2 text-lg">
                আপনার {state.type === "solo" ? "একা" : "ভাগে"} কোরবানী বুকিং সফলভাবে গ্রহণ করা হয়েছে।
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করে বুকিং নিশ্চিত করবে।
              </p>

              {state.total ? (
                <div className="rounded-2xl bg-primary text-primary-foreground p-5 mb-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-1 font-semibold">আনুমানিক মূল্য</p>
                  <p className="text-3xl font-bold font-serif text-secondary">৳ {state.total.toLocaleString("bn-BD")}</p>
                </div>
              ) : null}

              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-8 flex-wrap">
                <Phone className="h-4 w-4" />
                জরুরি প্রয়োজনে কল করুন: <a href="tel:01710233197" className="font-semibold text-primary">01710233197</a>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild variant="outline" size="lg">
                  <Link to="/agro"><ShoppingBag className="h-4 w-4 mr-2" /> Agro পেজে ফিরুন</Link>
                </Button>
                <Button asChild size="lg">
                  <Link to="/"><Home className="h-4 w-4 mr-2" /> হোম পেজ</Link>
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default QurbaniThankYou;
