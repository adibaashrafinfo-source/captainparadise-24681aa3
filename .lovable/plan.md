

# Captain Group Multi-Business Ecosystem — Implementation Plan

This is a very large-scale project. The current codebase already has a working foundation with Property (Captain Paradise), Resort (Captain Kingdom), and Agro modules plus an admin dashboard with authentication. I recommend building this incrementally in **phases** rather than all at once — each phase delivers usable value.

---

## What Already Exists
- Home page with Hero slider, Property/Resort/Agro previews, testimonials
- Property module (unit listing + detail + inquiry form)
- Resort module (package listing + detail + booking)
- Agro module (product listing + detail + cart + checkout + order tracking)
- Admin dashboard with CRUD for all 3 modules, booking/order management
- Auth system with admin login, role-based access
- Database tables with RLS for all entities
- Image upload to storage

## Phase 1 — New Pages & Navigation Expansion
**Priority: High | Effort: Medium**

1. **Create new pages:**
   - `/about` — About Captain Group (company history, mission, team)
   - `/career` — Job listings, apply form with CV upload
   - `/contact` — Contact form, Google Map embed, WhatsApp button
   - `/blog` — Blog listing + `/blog/:slug` detail page
   - `/privacy-policy` and `/terms` — Static legal pages

2. **Create new DB tables** (migration):
   - `blog_posts` (id, title, slug, content, image, author, published, created_at)
   - `job_listings` (id, title, department, description, requirements, status, created_at)
   - `job_applications` (id, job_id, name, email, phone, cv_url, created_at)
   - `contact_inquiries` (id, name, email, phone, message, created_at)

3. **Update navigation** — Add About, Career, Contact, Blog links to Navbar

4. **Admin panel extensions** — Add Blog, Career, Contact Inquiries management tabs to sidebar

## Phase 2 — Captain Valley (Housing/Plot Project)
**Priority: High | Effort: Medium**

1. **Create DB table**: `plots` (id, plot_number, size_katha, price_per_katha, status, type, location, image, description)
2. **New pages**: `/captain-valley` overview + `/captain-valley/:id` detail
3. **Features**: Plot filters (size, status, type), plot number search, installment plan section, inquiry form
4. **Admin**: Plot CRUD management in dashboard

## Phase 3 — Resort Enhancements (Captain Kingdom)
**Priority: Medium | Effort: High**

1. **New DB tables**: `tickets` (entry/ride), `events`, `restaurant_menu`, `promo_codes`, `reviews`
2. **Features**: Live booking calendar, ticket purchase flow, promo code system, customer reviews, event booking
3. **Admin**: Ticket management, menu management, promo code CRUD, event management

## Phase 4 — Agro Investment System
**Priority: Medium | Effort: Medium**

1. **New DB table**: `investment_plans` (id, type, name, min_amount, duration, roi_percentage, description)
2. **New pages**: `/agro/invest` — Investment plans listing with profit calculator
3. **Features**: ROI calculator, investor inquiry form, plan comparison

## Phase 5 — Payment Integration (bKash/Nagad)
**Priority: High | Effort: High**

1. **Edge functions** for bKash and Nagad payment APIs
2. **Requires**: bKash merchant credentials, Nagad merchant credentials (user must provide API keys)
3. **Payment flow**: Checkout → Payment gateway redirect → Callback → Order confirmation
4. **DB updates**: Add payment_status, transaction_id to orders table

## Phase 6 — Marketing & SEO
**Priority: Medium | Effort: Low-Medium**

1. **Facebook Pixel** + **Google Analytics 4** + **GTM** integration in `index.html`
2. **Dynamic SEO meta tags** using react-helmet-async per page
3. **Admin setting**: SEO meta fields, tracking code management
4. **Sitemap generation**

## Phase 7 — UX Enhancements
**Priority: Medium | Effort: Medium**

1. **Floating buttons**: WhatsApp chat, click-to-call, sticky contact
2. **Multi-language support** (Bangla/English) using i18n
3. **EMI Calculator** on property pages
4. **Brochure download** (PDF)
5. **Trust section**: Certificates, media coverage, partner brands, achievements

## Phase 8 — Security & Polish
**Priority: Low-Medium | Effort: Medium**

1. **reCAPTCHA** on all public forms
2. **Role-based admin access** (multiple admin roles)
3. **Data export to Excel** from admin panel
4. **Email/SMS notifications** for bookings and orders

---

## Recommended Approach

Given the scale, I suggest we **start with Phase 1** (new pages + navigation + blog/career/contact system). This gives the site a complete feel while building on the existing foundation. Each subsequent phase can be tackled one at a time.

**Which phase would you like to start with?**

