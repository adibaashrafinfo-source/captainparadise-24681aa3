import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-secondary font-serif mb-4">Captain Paradise</h3>
          <p className="text-primary-foreground/70 text-sm">Captain Real Estate Ltd. — Luxury living, nature escape & agro experience. Your one-stop destination.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-secondary">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <Link to="/property" className="hover:text-secondary transition-colors">Property</Link>
            <Link to="/resort" className="hover:text-secondary transition-colors">Resort</Link>
            <Link to="/agro" className="hover:text-secondary transition-colors">Agro Shop</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-secondary">Contact</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/70">
            <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> +880 1881-637074</span>
            <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> +880 1858-164954</span>
            <span className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@captainparadise.com</span>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> 112, Flora Pass Road, South Khulshi, Chattogram</span>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-secondary">Follow Us</h4>
          <div className="flex gap-3 text-sm text-primary-foreground/70">
            <a href="#" className="hover:text-secondary transition-colors">Facebook</a>
            <a href="#" className="hover:text-secondary transition-colors">Instagram</a>
            <a href="#" className="hover:text-secondary transition-colors">YouTube</a>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center text-sm text-primary-foreground/50">
        © 2026 Captain Real Estate Ltd. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
