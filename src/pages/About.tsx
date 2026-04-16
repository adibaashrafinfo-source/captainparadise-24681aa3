import { Building2, Trees, ShoppingBag, Users, Target, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const milestones = [
  { year: "2018", title: "Captain Group Founded", desc: "Started with a vision to build premium lifestyle solutions in Chattogram." },
  { year: "2020", title: "Captain Paradise Launched", desc: "12-storied luxury residential project at South Khulshi, Chattogram." },
  { year: "2022", title: "Captain Kingdom Resort", desc: "Opened a world-class resort destination with nature-inspired amenities." },
  { year: "2023", title: "Captain Agro Launched", desc: "Entered agro-commerce with premium livestock and organic farming." },
  { year: "2024", title: "Expanding Horizons", desc: "Captain Valley housing project and investment platform in development." },
];

const divisions = [
  { icon: Building2, title: "Captain Paradise", desc: "Premium real estate development — luxury apartments with modern amenities." },
  { icon: Trees, title: "Captain Kingdom", desc: "Resort & recreation — nature retreats, events, and hospitality services." },
  { icon: ShoppingBag, title: "Captain Agro", desc: "Agro-commerce & investment — livestock trading and farming investments." },
];

const About = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">About Captain Group</h1>
          <p className="text-lg text-primary-foreground/80">
            A diversified business conglomerate building premium lifestyle, hospitality, and agro-commerce solutions in Bangladesh.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-8 max-w-4xl">
          <Card className="border-secondary/20">
            <CardContent className="p-8 text-center">
              <Target className="h-10 w-10 text-secondary mx-auto mb-4" />
              <h2 className="text-2xl font-bold font-serif mb-3">Our Mission</h2>
              <p className="text-muted-foreground">To deliver world-class real estate, hospitality, and agro-commerce experiences that enrich lives and create lasting value for our customers and communities.</p>
            </CardContent>
          </Card>
          <Card className="border-secondary/20">
            <CardContent className="p-8 text-center">
              <Eye className="h-10 w-10 text-secondary mx-auto mb-4" />
              <h2 className="text-2xl font-bold font-serif mb-3">Our Vision</h2>
              <p className="text-muted-foreground">To become the most trusted multi-business ecosystem in Bangladesh, known for quality, innovation, and sustainable growth across all our ventures.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Divisions */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Our Business Divisions</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {divisions.map((d) => (
              <Card key={d.title} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <d.icon className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-bold font-serif mb-2">{d.title}</h3>
                  <p className="text-muted-foreground text-sm">{d.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Our Journey</h2>
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-xs shrink-0">
                    {m.year}
                  </div>
                  {i < milestones.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
                </div>
                <div className="pb-6">
                  <h3 className="font-bold font-serif">{m.title}</h3>
                  <p className="text-muted-foreground text-sm">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto text-center max-w-3xl">
          <Users className="h-10 w-10 text-secondary mx-auto mb-4" />
          <h2 className="text-3xl font-bold font-serif mb-4">Our Team</h2>
          <p className="text-muted-foreground">
            Led by visionary entrepreneurs and industry experts, our team of 100+ professionals across real estate, hospitality, and agriculture work together to deliver excellence in every project.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
