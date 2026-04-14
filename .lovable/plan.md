

# Captain Paradise Platform — Implementation Plan

## Design System
- **Primary:** Deep Green (#0F3D2E), **Secondary:** Gold (#D4AF37), **Background:** Off-white/Cream, **Accent:** Dark Charcoal
- Clean luxury aesthetic: generous spacing, soft shadows, rounded corners (12–16px), nature-inspired imagery
- Responsive across desktop, tablet, and mobile

## Homepage
- **Hero Section:** Full-screen background with headline "Luxury Stay Meets Nature & Agro Experience" and CTA buttons to each section
- **Hotel Preview** card with featured rooms
- **Resort Preview** card with featured packages
- **Agro Featured Products** (cow/goat highlights)
- **Why Choose Us** section with icons
- **Testimonials** carousel
- **CTA Banner** + **Footer** with contact, social links, location

## Hotel Section
- **Room Listing** page with cards (Single, Deluxe, Suite) showing image, price, key amenities
- **Room Detail** page: image gallery, full amenity list (WiFi, AC, Food, etc.), price, booking form
- **Booking Flow:** Check-in/out date pickers, guest count selector, confirmation screen
- **Facilities** section (Restaurant, Parking, Security)
- **Contact & Location** with embedded map

## Resort Section
- **Overview** page with nature-themed hero
- **Image/Video Gallery** with lightbox
- **Packages:** Day Package, Night Stay, Corporate Package — each with details and pricing
- **Activities:** Swimming, BBQ, Events showcase
- **Booking System** (same flow as hotel: dates, guests, confirmation)

## Agro E-commerce Section
- **Product Listing** with category filter (Cows / Goats)
- **Product Card:** Image, weight, age, price
- **Product Detail** page: multiple images, description, optional video placeholder
- **Cart System:** Add to cart, update quantities, remove items
- **Checkout:** Name, address, phone, delivery option, payment method selector (bKash/Nagad/COD — mock UI)
- **Order Confirmation** page

## Admin Dashboard
- Sidebar navigation with sections for Hotel, Resort, Agro, Orders
- **Hotel Admin:** Add/edit rooms with images, price, amenities
- **Resort Admin:** Manage packages and activities
- **Agro Admin:** Upload/edit products (images, weight, age, price, category)
- **Orders Management:** View and update order status
- **Customer Info:** View customer details from orders
- All data stored in-memory/mock — ready for future Supabase integration

## Navigation & Routing
- Top navbar with logo, section links (Hotel, Resort, Agro), and Admin access
- ~15 routes covering all pages across sections
- Mobile hamburger menu

