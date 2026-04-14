import { Link } from "react-router-dom";
import { projectInfo } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, MapPin, Car, Landmark, Phone, CheckCircle, Layers, Loader2 } from "lucide-react";
import PropertyGallery from "@/components/PropertyGallery";
import { usePropertyUnits } from "@/hooks/usePublicData";

const PropertyOverview = () => {
  const { units: propertyUnits, loading } = usePropertyUnits();

  const galleryImages = [
    { src: projectInfo.images.building3d, alt: "3D Building View", category: "3D View" },
    { src: projectInfo.images.rooftop, alt: "Rooftop Garden", category: "3D View" },
    { src: projectInfo.images.floorPlanTypical, alt: "Typical Floor Plan", category: "Floor Plans" },
    ...propertyUnits.filter(u => u.floor_plan).map((u) => ({
      src: u.floor_plan!,
      alt: `${u.name} Floor Plan`,
      category: "Floor Plans",
    })),
    { src: projectInfo.images.locationMap, alt: "Location Map", category: "Location" },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-[28rem] flex items-center justify-center">
        <img src={projectInfo.images.building3d} alt="Captain Paradise 3D View" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center text-primary-foreground px-4 max-w-3xl">
          <p className="text-secondary font-medium mb-2 tracking-wider uppercase text-sm">{projectInfo.company}</p>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-3">Captain Paradise</h1>
          <p className="text-lg text-primary-foreground/80 italic">{projectInfo.tagline}</p>
          <p className="text-primary-foreground/60 mt-2 flex items-center justify-center gap-2">
            <MapPin className="h-4 w-4" /> {projectInfo.location}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <section className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold font-serif mb-4">{projectInfo.motto}</h2>
          <p className="text-muted-foreground leading-relaxed">{projectInfo.introduction}</p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Project at a Glance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Building2, label: "Building Type", value: projectInfo.projectType },
              { icon: Layers, label: "Stories", value: projectInfo.stories },
              { icon: Landmark, label: "Total Apartments", value: `${projectInfo.totalApartments} Units` },
              { icon: Car, label: "Car Parking", value: `${projectInfo.totalParking} Spaces` },
              { icon: Building2, label: "Land Area", value: projectInfo.landArea },
              { icon: Layers, label: "Unit Size", value: projectInfo.unitSize },
              { icon: Building2, label: "Lifts", value: `${projectInfo.lifts} nos` },
              { icon: Building2, label: "Est. Duration", value: projectInfo.estimatedDuration },
            ].map((item) => (
              <Card key={item.label} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <item.icon className="h-8 w-8 text-secondary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="font-semibold text-sm">{item.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <PropertyGallery images={galleryImages} />

        <section className="mb-16">
          <h2 className="text-3xl font-bold font-serif text-center mb-10">Available Units</h2>
          {loading ? (
            <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {propertyUnits.map((unit) => (
                <Card key={unit.id} className="overflow-hidden hover:shadow-xl transition-all group">
                  <div className="overflow-hidden">
                    {unit.floor_plan ? (
                      <img src={unit.floor_plan} alt={unit.name} className="w-full h-64 object-contain bg-muted p-2 group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    ) : (
                      <div className="w-full h-64 bg-muted flex items-center justify-center text-muted-foreground">No Image</div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{unit.name} — {unit.size}</h3>
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{unit.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4 text-xs">
                      <span className="bg-muted px-2 py-1 rounded-md">🛏 {unit.beds} Beds</span>
                      <span className="bg-muted px-2 py-1 rounded-md">🚿 {unit.toilets} Toilets</span>
                      <span className="bg-muted px-2 py-1 rounded-md">🏠 {unit.balconies} Balconies</span>
                      <span className="bg-muted px-2 py-1 rounded-md">🍳 Kitchen</span>
                      {unit.parking && <span className="bg-muted px-2 py-1 rounded-md">🅿️ Parking</span>}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-secondary font-bold text-xl">
                        ৳{(unit.price / 100000).toFixed(0)} Lakh
                        <span className="text-sm font-normal text-muted-foreground"> (land share)</span>
                      </span>
                      <Button asChild><Link to={`/property/${unit.id}`}>View Details</Link></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold font-serif text-center mb-6">Prime Location</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <img src={projectInfo.images.locationMap} alt="Location Map" className="w-full rounded-xl shadow-lg border" />
            <div>
              <p className="text-muted-foreground mb-4">Captain Paradise enjoys multiple entry and exit facilities and is surrounded by top educational institutions, hospitals, and recreational areas.</p>
              <h4 className="font-semibold mb-3">Nearby Landmarks</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {projectInfo.nearbyPlaces.map((place) => (
                  <div key={place} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary mt-0.5 shrink-0" />
                    <span>{place}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16 bg-primary text-primary-foreground rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold font-serif text-center mb-8">Pricing & Booking</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { amount: "৳27 Lakh", label: "Total Land Share Value (per flat)" },
              { amount: "৳3 Lakh", label: "Down Payment at Booking" },
              { amount: "৳50,000", label: "Owner's Association Reserve Fund" },
            ].map((p) => (
              <div key={p.label} className="text-center p-6 bg-primary-foreground/5 rounded-xl border border-primary-foreground/10">
                <p className="text-3xl font-bold text-secondary">{p.amount}</p>
                <p className="text-primary-foreground/70 text-sm mt-1">{p.label}</p>
              </div>
            ))}
          </div>
          <div className="space-y-3 max-w-3xl mx-auto">
            {projectInfo.termsAndConditions.map((term, i) => (
              <div key={i} className="flex items-start gap-3 text-sm text-primary-foreground/80">
                <span className="text-secondary font-bold mt-0.5">{i + 1}.</span>
                <span>{term}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold font-serif text-center mb-6">Registration Package Includes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {projectInfo.registrationPackage.map((item) => (
              <div key={item} className="text-center p-4 bg-card rounded-xl shadow-sm border">
                <CheckCircle className="h-6 w-6 text-secondary mx-auto mb-2" />
                <p className="text-sm font-medium">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="text-center">
          <h2 className="text-3xl font-bold font-serif mb-4">Contact Us</h2>
          <p className="text-muted-foreground mb-4">{projectInfo.location}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {projectInfo.contactNumbers.map((num) => (
              <a key={num} href={`tel:${num.replace(/\s/g, "")}`} className="flex items-center gap-2 text-secondary font-semibold hover:underline">
                <Phone className="h-4 w-4" /> {num}
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PropertyOverview;
