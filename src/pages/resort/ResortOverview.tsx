import { Link } from "react-router-dom";
import { resortPackages, resortActivities, resortGallery } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import heroResort from "@/assets/hero-resort.jpg";

const ResortOverview = () => {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-80 flex items-center justify-center">
        <img src={heroResort} alt="Resort" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-2">Resort & Nature Escape</h1>
          <p className="text-lg text-primary-foreground/80">Reconnect with nature in luxury</p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Our Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {resortPackages.map((pkg) => (
              <Card key={pkg.id} className="overflow-hidden hover:shadow-xl transition-all group">
                <div className="overflow-hidden relative">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  <span className="absolute top-3 left-3 text-xs font-bold bg-secondary text-secondary-foreground px-3 py-1 rounded-full uppercase">{pkg.type}</span>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mt-1 mb-2">{pkg.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{pkg.description}</p>
                  <p className="text-sm text-muted-foreground mb-2">⏱ {pkg.duration} • 👥 Up to {pkg.maxGuests}</p>
                  <ul className="text-sm text-muted-foreground mb-4 space-y-1">
                    {pkg.includes.map((item) => <li key={item} className="flex items-center gap-1"><span className="text-secondary">✓</span> {item}</li>)}
                  </ul>
                  <div className="flex items-center justify-between">
                    <span className="text-secondary font-bold text-xl">৳{pkg.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/person</span></span>
                    <Button asChild><Link to={`/resort/${pkg.id}`}>Book Now</Link></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Activities & Experiences</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {resortActivities.map((a) => (
              <div key={a.name} className="text-center p-5 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow border">
                <div className="text-4xl mb-3">{a.icon}</div>
                <h4 className="font-semibold text-sm mb-1">{a.name}</h4>
                <p className="text-xs text-muted-foreground">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {resortGallery.map((img, i) => (
              <img key={i} src={img} alt={`Resort ${i + 1}`} onClick={() => setLightboxImg(img)} className="w-full h-48 md:h-64 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold font-serif mb-4">Contact Us for Group Bookings</h2>
          <p className="text-primary-foreground/70 mb-6">Call us at +880 1XXX-XXXXXX or email info@captainparadise.com</p>
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">Call Now</Button>
        </div>
      </section>

      <Dialog open={!!lightboxImg} onOpenChange={() => setLightboxImg(null)}>
        <DialogContent className="max-w-4xl p-0">
          {lightboxImg && <img src={lightboxImg} alt="Gallery" className="w-full h-auto rounded-lg" />}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ResortOverview;
