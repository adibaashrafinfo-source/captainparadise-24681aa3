import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";
import captainLogo from "@/assets/captain-logo.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Kingdom", path: "/kingdom" },
  { label: "Resort", path: "/resort" },
  { label: "Agro", path: "/agro" },
  { label: "Valley", path: "/captain-valley" },
  { label: "Property", path: "/property" },
  { label: "About", path: "/about" },
  { label: "Career", path: "/career" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { itemCount } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-primary/20">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={captainLogo} alt="Captain Group" className="h-10 w-10 rounded-full object-cover border border-secondary/30" />
          <div className="flex flex-col">
            <span className="text-lg font-bold text-secondary font-serif leading-tight">Captain Group</span>
            <span className="text-[10px] text-primary-foreground/50 leading-tight">Multi-Business Ecosystem</span>
          </div>
        </Link>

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
