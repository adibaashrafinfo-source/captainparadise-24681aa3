import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, ArrowRight, Anchor } from "lucide-react";
import captainLogo from "@/assets/captain-logo.png";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    {/* Main Footer */}
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <img src={captainLogo} alt="Captain Paradise" className="h-14 w-14 rounded-full object-cover border-2 border-secondary/30" />
            <div>
              <h3 className="text-xl font-bold text-secondary font-serif">Captain Paradise</h3>
              <p className="text-xs text-primary-foreground/50">Captain Real Estate Ltd.</p>
            </div>
          </div>
          <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
            Luxury living, nature escape & agro experience. Your one-stop destination for premium real estate, resort getaways, and farm-fresh livestock.
          </p>
          <div className="flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-5 text-secondary text-sm uppercase tracking-wider">Quick Links</h4>
          <div className="flex flex-col gap-3">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/property", label: "Property" },
              { to: "/captain-valley", label: "Captain Valley" },
              { to: "/resort", label: "Resort" },
              { to: "/agro", label: "Agro Shop" },
              { to: "/career", label: "Career" },
              { to: "/blog", label: "Blog" },
              { to: "/contact", label: "Contact" },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="text-primary-foreground/60 hover:text-secondary transition-colors text-sm flex items-center gap-2 group">
                <ArrowRight className="h-3 w-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold mb-5 text-secondary text-sm uppercase tracking-wider">Our Services</h4>
          <div className="flex flex-col gap-3">
            {[
              "Luxury Apartments",
              "Resort & Nature Escape",
              "Agro Farm Products",
              "Corporate Retreats",
              "Event Venues",
            ].map((s) => (
              <span key={s} className="text-primary-foreground/60 text-sm flex items-center gap-2">
                <Anchor className="h-3 w-3 text-secondary/50" />
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-5 text-secondary text-sm uppercase tracking-wider">Contact Us</h4>
          <div className="flex flex-col gap-4 text-sm text-primary-foreground/60">
            <a href="tel:+8801881637074" className="flex items-start gap-3 hover:text-secondary transition-colors">
              <Phone className="h-4 w-4 mt-0.5 shrink-0 text-secondary/70" />
              <span>+880 1881-637074</span>
            </a>
            <a href="tel:+8801858164954" className="flex items-start gap-3 hover:text-secondary transition-colors">
              <Phone className="h-4 w-4 mt-0.5 shrink-0 text-secondary/70" />
              <span>+880 1858-164954</span>
            </a>
            <a href="mailto:info@captainparadise.com" className="flex items-start gap-3 hover:text-secondary transition-colors">
              <Mail className="h-4 w-4 mt-0.5 shrink-0 text-secondary/70" />
              <span>info@captainparadise.com</span>
            </a>
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-secondary/70" />
              <span>112, Flora Pass Road, South Khulshi, Chattogram</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="border-t border-primary-foreground/10">
      <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-primary-foreground/40">
          © 2026 Captain Real Estate Ltd. All rights reserved.
        </p>
        <div className="flex gap-6 text-xs text-primary-foreground/40">
          <Link to="/privacy-policy" className="hover:text-primary-foreground/60 transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-primary-foreground/60 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
