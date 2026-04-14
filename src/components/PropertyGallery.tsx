import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

interface PropertyGalleryProps {
  images: GalleryImage[];
}

const PropertyGallery = ({ images }: PropertyGalleryProps) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");

  const categories = ["all", ...Array.from(new Set(images.map((i) => i.category)))];
  const filtered = filter === "all" ? images : images.filter((i) => i.category === filter);

  const openLightbox = (index: number) => {
    const actualIndex = images.indexOf(filtered[index]);
    setLightboxIndex(actualIndex);
  };

  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold font-serif text-center mb-6">Project Gallery</h2>

      {/* Filter buttons */}
      <div className="flex justify-center gap-2 mb-8 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all border",
              filter === cat
                ? "bg-secondary text-secondary-foreground border-secondary"
                : "bg-card text-muted-foreground border-border hover:border-secondary/50"
            )}
          >
            {cat === "all" ? "All" : cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((img, i) => (
          <div
            key={`${img.src}-${i}`}
            onClick={() => openLightbox(i)}
            className="relative overflow-hidden rounded-lg cursor-pointer group aspect-square"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-300 flex items-center justify-center">
              <span className="text-primary-foreground font-medium opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                {img.alt}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <Dialog open={lightboxIndex !== null} onOpenChange={() => setLightboxIndex(null)}>
        <DialogContent className="max-w-5xl p-0 bg-primary/95 border-none">
          {lightboxIndex !== null && (
            <div className="relative">
              <img
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].alt}
                className="w-full max-h-[85vh] object-contain"
              />
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <p className="text-primary-foreground font-medium">{images[lightboxIndex].alt}</p>
                <p className="text-primary-foreground/60 text-sm">{images[lightboxIndex].category}</p>
              </div>
              <button
                onClick={() => setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)}
                className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-primary/60 flex items-center justify-center text-primary-foreground hover:bg-primary/80 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setLightboxIndex((lightboxIndex + 1) % images.length)}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-primary/60 flex items-center justify-center text-primary-foreground hover:bg-primary/80 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PropertyGallery;
