import { cn } from "@/lib/utils";
import {
  Building2, Trees, ShoppingBag, ClipboardList, Package, LayoutDashboard,
  ChevronLeft, ChevronRight, Settings, Users, Globe, Briefcase, Mail, LandPlot, Castle, Beef, Coins, Tag, FileText
} from "lucide-react";
import captainLogo from "@/assets/captain-logo.png";

interface AdminSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "site-content", label: "Site Content (CMS)", icon: FileText },
  { id: "kingdom-bookings", label: "Kingdom Bookings", icon: Castle },
  { id: "property-inquiries", label: "Property Inquiries", icon: ClipboardList },
  { id: "resort-bookings", label: "Resort Bookings", icon: Users },
  { id: "agro-orders", label: "Agro Orders", icon: Package },
  { id: "qurbani-bookings", label: "কোরবানী বুকিং", icon: Beef },
  { id: "investment-bookings", label: "Investment Bookings", icon: Coins },
  { id: "promo-codes", label: "Promo Codes", icon: Tag },
  { id: "kingdom", label: "Manage Kingdom", icon: Castle },
  { id: "units", label: "Manage Property", icon: Building2 },
  { id: "plots", label: "Manage Plots", icon: LandPlot },
  { id: "packages", label: "Manage Resort", icon: Trees },
  { id: "products", label: "Manage Agro", icon: ShoppingBag },
  { id: "blog", label: "Blog Posts", icon: Globe },
  { id: "careers", label: "Job Listings", icon: Briefcase },
  { id: "contact-inquiries", label: "Contact Inquiries", icon: Mail },
  { id: "settings", label: "Settings", icon: Settings },
];

const AdminSidebar = ({ activeTab, onTabChange, collapsed, onCollapsedChange }: AdminSidebarProps) => {
  return (
    <aside className={cn(
      "fixed left-0 top-16 bottom-0 z-40 bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300",
      collapsed ? "w-16" : "w-60"
    )}>
      {/* Logo area */}
      <div className={cn("p-4 border-b border-sidebar-border flex items-center gap-3", collapsed && "justify-center")}>
        <img src={captainLogo} alt="Admin" className="h-8 w-8 rounded-full object-cover shrink-0" />
        {!collapsed && <span className="font-semibold text-sidebar-foreground text-sm">Admin Panel</span>}
      </div>

      {/* Menu */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors",
              collapsed && "justify-center px-2",
              activeTab === item.id
                ? "bg-sidebar-accent text-sidebar-primary font-medium"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            )}
            title={collapsed ? item.label : undefined}
          >
            <item.icon className={cn("h-4.5 w-4.5 shrink-0", activeTab === item.id && "text-sidebar-primary")} />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => onCollapsedChange(!collapsed)}
        className="p-3 border-t border-sidebar-border text-sidebar-foreground/50 hover:text-sidebar-foreground transition-colors flex items-center justify-center"
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>
    </aside>
  );
};

export default AdminSidebar;
