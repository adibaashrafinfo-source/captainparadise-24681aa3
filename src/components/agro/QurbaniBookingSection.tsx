import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Award, Truck, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const QurbaniBookingSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_60%),radial-gradient(ellipse_at_bottom,hsl(var(--secondary)/0.08),transparent_60%)] bg-background">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="container mx-auto max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-secondary/20 via-secondary/15 to-secondary/20 text-foreground border border-secondary/40 text-xs font-semibold uppercase tracking-[0.2em] mb-5 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-secondary" /> Qurbani 1446 · 2026
          </div>
          <h2 className="text-4xl md:text-6xl font-bold font-serif text-primary mb-4 leading-tight">
            কোরবানী বুকিং করুন
          </h2>
          <div className="mx-auto h-[2px] w-24 bg-gradient-to-r from-transparent via-secondary to-transparent mb-5" />
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            আপনার পছন্দমতো কোরবানীর ব্যবস্থা করুন সহজেই — স্বচ্ছ মূল্য, যত্নসহ প্রসেসিং এবং বিশ্বস্ত সেবা।
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-10"
        >
          {[
            { Icon: ShieldCheck, label: "১০০% হালাল গ্যারান্টি" },
            { Icon: Award, label: "প্রিমিয়াম জাতের গরু" },
            { Icon: Truck, label: "নিরাপদ ডেলিভারি" },
          ].map((t) => (
            <div key={t.label} className="flex items-center gap-2 md:gap-3 justify-center rounded-xl border border-border/60 bg-card/60 backdrop-blur px-3 py-3 shadow-sm">
              <t.Icon className="h-5 w-5 text-secondary shrink-0" />
              <span className="text-xs md:text-sm font-medium text-foreground/90">{t.label}</span>
            </div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {[
            { id: "solo", icon: "🐄", title: "একা কোরবানী দিতে চাই", desc: "সম্পূর্ণ একটি গরু আপনার নামে", tag: "Premium" },
            { id: "shared", icon: "👥", title: "ভাগে কোরবানী দিতে চাই", desc: "৭ ভাগের মধ্যে আপনার অংশ নিন", tag: "জনপ্রিয়" },
          ].map((opt) => (
            <motion.button
              key={opt.id}
              onClick={() => navigate(`/agro/qurbani/${opt.id}`)}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "group relative text-left rounded-2xl border-2 border-border bg-card hover:border-secondary/60 p-6 md:p-7 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-2xl"
              )}
            >
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-secondary/15 text-secondary border border-secondary/30">
                {opt.tag}
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl bg-muted group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-secondary/25 group-hover:to-primary/15 transition-all">
                  {opt.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-xl font-bold font-serif text-foreground mb-1">{opt.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{opt.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-secondary font-semibold text-sm group-hover:gap-3 transition-all">
                    এখনই বুকিং করুন <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QurbaniBookingSection;
