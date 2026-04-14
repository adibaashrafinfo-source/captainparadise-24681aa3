import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Hotel", path: "/hotel" },
  { label: "Resort", path: "/resort" },
  { label: "Agro", path: "/agro" },
  { label: "Admin", path: "/admin" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { itemCount } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-primary/20">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-secondary font-serif">Captain</span>
          <span className="text-xl text-primary-foreground font-serif">Paradise</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-secondary",
                location.pathname === l.path || (l.path !== "/" && location.pathname.startsWith(l.path))
                  ? "text-secondary"
                  : "text-primary-foreground/80"
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/agro/cart" className="relative">
            <ShoppingCart className="h-5 w-5 text-primary-foreground/80 hover:text-secondary transition-colors" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                {itemCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <Link to="/agro/cart" className="relative">
            <ShoppingCart className="h-5 w-5 text-primary-foreground" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                {itemCount}
              </span>
            )}
          </Link>
          <Button variant="ghost" size="icon" onClick={() => setOpen(!open)} className="text-primary-foreground">
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-primary border-t border-primary/20 py-4">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              onClick={() => setOpen(false)}
              className={cn(
                "block px-6 py-3 text-sm font-medium transition-colors",
                location.pathname === l.path ? "text-secondary" : "text-primary-foreground/80 hover:text-secondary"
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
