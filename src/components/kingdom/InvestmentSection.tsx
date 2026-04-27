import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Tag, Coins, TrendingUp, CalendarDays, Home, ShieldCheck, ArrowRight, Sparkles, CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import InvestmentBookingDialog from "./InvestmentBookingDialog";

const formatBn = (n: number) => n.toLocaleString("bn-BD");

const useCounter = (target: number, duration = 1800, start = false) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return val;
};

const StatCounter = ({ value, suffix = "", started }: { value: number; suffix?: string; started: boolean }) => {
  const v = useCounter(value, 1800, started);
  return <span>{formatBn(v)}{suffix}</span>;
};

const features = [
  {
    Icon: Tag,
    title: "মোট শেয়ার সংখ্যা",
    desc: "মাত্র ১০,০০০টি শেয়ার উপলব্ধ — সীমিত সুযোগ, স্থায়ী মালিকানা",
    highlight: { value: 10000, suffix: "টি" },
  },
  {
    Icon: Coins,
    title: "প্রতি শেয়ারের মূল্য",
    desc: "প্রতিটি শেয়ারের মূল্য মাত্র ৩ লক্ষ টাকা — রেজিস্ট্রেশন দলিলসহ ০.৫ ডেসিমেল জমির মালিকানা পাবেন",
    highlight: { value: 3, suffix: " লক্ষ ৳" },
  },
  {
    Icon: TrendingUp,
    title: "মুনাফা বিতরণ",
    desc: "২০২৭ সালের শেষে বিনিয়োগকারীরা মুনাফা পাবেন — প্রতি শেয়ারে মোট মুনাফার ৫০% বিতরণ করা হবে",
    highlight: { value: 50, suffix: "%" },
  },
  {
    Icon: CalendarDays,
    title: "মুনাফার সময়কাল",
    desc: "২০২৭ সালের মধ্যে বিনিয়োগ পরিপক্ক হবে এবং নির্ধারিত সময়ে মুনাফা প্রদান করা হবে",
    highlight: { value: 2027, suffix: "" },
  },
  {
    Icon: Home,
    title: "পারিবারিক থাকার সুবিধা",
    desc: "প্রতিটি শেয়ারহোল্ডার বার্ষিক ৩ রাত ২ দিন পরিবারসহ Kingdom-এ বিনামূল্যে অবস্থান করতে পারবেন",
    highlight: { value: 3, suffix: " রাত" },
  },
];

const summaryRows = [
  ["মোট শেয়ার", "১০,০০০টি"],
  ["প্রতি শেয়ার মূল্য", "৩,০০,০০০ টাকা"],
  ["জমির পরিমাণ", "০.৫ ডেসিমেল (রেজিস্ট্রেশন দলিলসহ)"],
  ["মুনাফা বিতরণ", "৫০% প্রতি শেয়ারে"],
  ["মুনাফার সময়", "২০২৭ সালের শেষ"],
  ["থাকার সুবিধা", "৩ দিন ২ রাত (পরিবারসহ)"],
];

const trustPoints = [
  "রেজিস্ট্রেশন দলিলসহ জমির মালিকানা নিশ্চিত",
  "স্বচ্ছ মুনাফা বিতরণ ব্যবস্থা",
  "পারিবারিক রিসোর্ট সুবিধা প্রতি বছর",
];

const InvestmentSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [bookingOpen, setBookingOpen] = useState(false);

  const scrollToDetails = () => {
    document.getElementById("investment-summary")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-4 overflow-hidden text-primary-foreground bg-[radial-gradient(ellipse_at_top_left,hsl(160_45%_18%),hsl(160_56%_10%)_60%,hsl(160_60%_6%))]"
    >
      {/* royal decorative layer */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[28rem] h-[28rem] rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-secondary/15 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--secondary)/0.06)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--secondary)/0.06)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)]" />
      </div>

      <div className="container mx-auto max-w-6xl relative">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/15 border border-secondary/40 text-secondary text-xs font-semibold uppercase tracking-[0.25em] mb-5">
            <Sparkles className="h-3.5 w-3.5" /> Premium Investment Opportunity
          </div>
          <h2 className="text-4xl md:text-6xl font-bold font-serif mb-4 leading-tight">
            <span className="bg-gradient-to-r from-secondary via-secondary to-secondary/70 bg-clip-text text-transparent">
              Kingdom-এ বিনিয়োগ করুন
            </span>
          </h2>
          <div className="mx-auto h-[2px] w-28 bg-gradient-to-r from-transparent via-secondary to-transparent mb-5" />
          <p className="text-base md:text-lg text-primary-foreground/75 max-w-2xl mx-auto">
            একটি স্মার্ট বিনিয়োগ — জমি, মুনাফা এবং অভিজ্ঞতা একসাথে।
          </p>
        </motion.div>

        {/* feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl border border-secondary/20 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md p-6 overflow-hidden hover:border-secondary/50 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/0 via-secondary/0 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-secondary/30 to-secondary/10 border border-secondary/30 mb-4 shadow-lg shadow-secondary/10">
                  <f.Icon className="h-6 w-6 text-secondary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold font-serif text-secondary mb-1">
                  <StatCounter value={f.highlight.value} suffix={f.highlight.suffix} started={inView} />
                </div>
                <h3 className="text-lg font-bold font-serif text-primary-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-primary-foreground/70 leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* summary box */}
        <motion.div
          id="investment-summary"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative rounded-3xl border border-secondary/30 bg-gradient-to-br from-[hsl(160_60%_8%)] via-[hsl(160_55%_12%)] to-[hsl(160_50%_10%)] p-8 md:p-10 shadow-2xl shadow-black/40 overflow-hidden mb-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--secondary)/0.18),transparent_60%)] pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-secondary/15 border border-secondary/30 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-serif text-secondary">বিনিয়োগ সারসংক্ষেপ</h3>
                <p className="text-sm text-primary-foreground/60">এক নজরে সকল গুরুত্বপূর্ণ তথ্য</p>
              </div>
            </div>

            <div className="rounded-2xl border border-secondary/15 overflow-hidden divide-y divide-secondary/10">
              {summaryRows.map(([label, value], i) => (
                <div
                  key={label}
                  className={cn(
                    "grid grid-cols-2 gap-4 px-5 py-4 transition-colors hover:bg-secondary/5",
                    i % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent"
                  )}
                >
                  <div className="text-sm md:text-base text-primary-foreground/70 font-medium">{label}</div>
                  <div className="text-sm md:text-base font-bold text-secondary font-serif text-right">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid sm:grid-cols-3 gap-3 mb-12"
        >
          {trustPoints.map((t) => (
            <div key={t} className="flex items-center gap-3 rounded-xl border border-secondary/20 bg-white/5 backdrop-blur px-4 py-3">
              <div className="h-8 w-8 rounded-full bg-secondary/20 border border-secondary/40 flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-4 w-4 text-secondary" />
              </div>
              <span className="text-sm font-medium text-primary-foreground/85">{t}</span>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            onClick={() => setBookingOpen(true)}
            size="lg"
            className="h-13 py-6 px-8 text-base font-semibold bg-gradient-to-r from-secondary to-secondary/85 text-secondary-foreground hover:from-secondary/90 hover:to-secondary shadow-xl shadow-secondary/25"
          >
            এখনই বিনিয়োগ করুন <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            onClick={scrollToDetails} variant="outline" size="lg"
            className="h-13 py-6 px-8 text-base font-semibold border-secondary/40 text-secondary hover:bg-secondary/10 hover:text-secondary bg-transparent"
          >
            বিস্তারিত জানুন
          </Button>
        </motion.div>
      </div>
      <InvestmentBookingDialog open={bookingOpen} onOpenChange={setBookingOpen} />
    </section>
  );
};

export default InvestmentSection;
