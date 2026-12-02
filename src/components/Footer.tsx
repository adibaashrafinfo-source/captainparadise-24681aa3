import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, ArrowRight, Anchor } from "lucide-react";
import captainLogo from "@/assets/captain-logo.png";
import { useSiteContent } from "@/hooks/useSiteContent";
import { telHref } from "@/lib/siteContent";

const Footer = () => {
  const { brand, footer: f } = useSiteContent();
  const logoSrc = brand.logoUrl || captainLogo;
  return (
  <footer className="bg-primary text-primary-foreground">
    {/* Main Footer */}
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <img src={logoSrc} alt={f.brandName} className="h-14 w-14 rounded-full object-cover border-2 border-secondary/30" />
            <div>
              <h3 className="text-xl font-bold text-secondary font-serif">{f.brandName}</h3>
              <p className="text-xs text-primary-foreground/50">{f.brandSubtitle}</p>
            </div>
          </div>
          <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
            {f.description}
          </p>
          <div className="flex gap-3">
            <a href={f.facebook} target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={f.instagram} target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={f.youtube} target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-5 text-secondary text-sm uppercase tracking-wider">Quick Links</h4>
          <div className="flex flex-col gap-3">
            {f.quickLinks.map((link) => (
              <Link key={link.path} to={link.path} className="text-primary-foreground/60 hover:text-secondary transition-colors text-sm flex items-center gap-2 group">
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
            {f.services.map((s) => (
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
            {f.phones.map((phone) => (
              <a key={phone} href={telHref(phone)} className="flex items-start gap-3 hover:text-secondary transition-colors">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-secondary/70" />
                <span>{phone}</span>
              </a>
            ))}
            <a href={`mailto:${f.email}`} className="flex items-start gap-3 hover:text-secondary transition-colors">
              <Mail className="h-4 w-4 mt-0.5 shrink-0 text-secondary/70" />
              <span>{f.email}</span>
            </a>
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-secondary/70" />
              <span>{f.address}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="border-t border-primary-foreground/10">
      <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-primary-foreground/40">
          {f.copyright}
        </p>
        <div className="flex gap-6 text-xs text-primary-foreground/40">
          <Link to="/privacy-policy" className="hover:text-primary-foreground/60 transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-primary-foreground/60 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  </footer>
);
};

export default Footer;
