import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import { BookingProvider } from "@/contexts/BookingContext";
import { AuthProvider } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Career from "./pages/Career";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import PropertyOverview from "./pages/property/PropertyOverview";
import PropertyUnitDetail from "./pages/property/PropertyUnitDetail";
import ResortOverview from "./pages/resort/ResortOverview";
import ResortPackageDetail from "./pages/resort/ResortPackageDetail";
import BookingFacilities from "./pages/resort/BookingFacilities";
import Kingdom from "./pages/Kingdom";
import AgroProducts from "./pages/agro/AgroProducts";
import AgroProductDetail from "./pages/agro/AgroProductDetail";
import Cart from "./pages/agro/Cart";
import Checkout from "./pages/agro/Checkout";
import OrderConfirmation from "./pages/agro/OrderConfirmation";
import TrackOrder from "./pages/agro/TrackOrder";
import CaptainValley from "./pages/valley/CaptainValley";
import PlotDetail from "./pages/valley/PlotDetail";
import QurbaniBookingPage from "./pages/agro/QurbaniBookingPage";
import QurbaniThankYou from "./pages/agro/QurbaniThankYou";
import WhatsAppFloat from "./components/WhatsAppFloat";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import ResetPassword from "./pages/admin/ResetPassword";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <CartProvider>
          <BookingProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ScrollToTop />
              <Navbar />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/career" element={<Career />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogDetail />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/property" element={<PropertyOverview />} />
                <Route path="/property/:id" element={<PropertyUnitDetail />} />
                <Route path="/resort" element={<ResortOverview />} />
                <Route path="/resort/booking" element={<BookingFacilities />} />
                <Route path="/resort/:id" element={<ResortPackageDetail />} />
                <Route path="/kingdom" element={<Kingdom />} />
                <Route path="/agro" element={<AgroProducts />} />
                <Route path="/agro/cart" element={<Cart />} />
                <Route path="/agro/checkout" element={<Checkout />} />
                <Route path="/agro/order-confirmation/:orderId" element={<OrderConfirmation />} />
                <Route path="/agro/track" element={<TrackOrder />} />
                <Route path="/agro/qurbani/thank-you" element={<QurbaniThankYou />} />
                <Route path="/agro/qurbani/:type" element={<QurbaniBookingPage />} />
                <Route path="/agro/:id" element={<AgroProductDetail />} />
                <Route path="/captain-valley" element={<CaptainValley />} />
                <Route path="/captain-valley/:id" element={<PlotDetail />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <Footer />
              <WhatsAppFloat />
            </BrowserRouter>
          </BookingProvider>
        </CartProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
