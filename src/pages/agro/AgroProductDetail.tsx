import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { ArrowLeft, ShoppingCart, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAgroProducts } from "@/hooks/usePublicData";

const AgroProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products, loading } = useAgroProducts();
  const product = products.find((p) => p.id === id);
  const [selectedImg, setSelectedImg] = useState(0);

  if (loading) return <div className="min-h-screen flex items-center justify-center pt-16"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (!product) return <div className="pt-24 text-center">Product not found. <Link to="/agro" className="text-secondary underline">Back</Link></div>;

  const images = product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : []);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      category: product.category as "cow" | "goat",
      price: product.price,
      image: product.image || "",
      images: product.images || [],
      description: product.description || "",
      weight: product.weight || "",
      age: product.age || "",
      breed: product.breed || "",
      health: product.health || "",
    });
    toast.success("Added to cart!");
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            {images.length > 0 && (
              <>
                <img src={images[selectedImg]} alt={product.name} className="w-full h-80 md:h-96 object-cover rounded-lg mb-4" />
                <div className="flex gap-2">
                  {images.map((img, i) => (
                    <img key={i} src={img} onClick={() => setSelectedImg(i)} className={cn("h-20 w-28 object-cover rounded-md cursor-pointer border-2", i === selectedImg ? "border-secondary" : "border-transparent")} alt="" />
                  ))}
                </div>
              </>
            )}
          </div>

          <div>
            <span className="text-xs font-medium bg-secondary/20 text-secondary-foreground px-2 py-1 rounded-full uppercase">{product.category}</span>
            <h1 className="text-3xl font-bold font-serif mt-3 mb-2">{product.name}</h1>
            <p className="text-3xl font-bold text-secondary mb-4">৳{product.price.toLocaleString()}</p>
            <p className="text-muted-foreground mb-6">{product.description}</p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-muted p-3 rounded-md"><span className="text-sm text-muted-foreground">Breed</span><p className="font-semibold">{product.breed}</p></div>
              <div className="bg-muted p-3 rounded-md"><span className="text-sm text-muted-foreground">Weight</span><p className="font-semibold">{product.weight}</p></div>
              <div className="bg-muted p-3 rounded-md"><span className="text-sm text-muted-foreground">Age</span><p className="font-semibold">{product.age}</p></div>
              <div className="bg-muted p-3 rounded-md"><span className="text-sm text-muted-foreground">Health</span><p className="font-semibold">{product.health}</p></div>
            </div>

            <Button onClick={handleAddToCart} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg">
              <ShoppingCart className="h-5 w-5 mr-2" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgroProductDetail;
