

# Captain Group — PDF-Based Restructure Plan

The PDF defines four core business modules. I'll align the entire site with this structure: **Captain Kingdom (Amusement Park)**, **Resort**, **Captain Agro** (with unique-code livestock booking), and **Captain Valley (Real Estate)**.

## What Will Change

### 1. NEW Module — Captain Kingdom (Amusement Park)
A brand-new section the site doesn't have yet.
- New page `/kingdom` — "Park as like as Foys Lake" theme
- Sections: Park rides, attractions, ticket pricing, opening hours, gallery
- Booking facility: Park entry tickets (adult/child/family packs)
- Add to navbar between Home and Property
- New DB table `kingdom_attractions` (name, description, image, type, price)
- Admin CRUD tab in dashboard

### 2. Resort Module — Expand per PDF
Current resort exists but needs PDF-aligned features:
- Add explicit feature blocks: **Cottage, Swimming Pool, Restaurant, Water Ride, Kids Play Items**
- **Booking Facilities** consolidated booking page covering all three: **Park ticket, Cottage, Suites & Rooms** (PDF says "Swits & room" → Suites & Rooms)
- Keep existing resort packages

### 3. Captain Agro — Unique Code Livestock System (Major Update)
PDF explicitly requires: *"each cow/goat/buffalo/duck has a unique individual code, and booking happens with that code"*.

- Add `unique_code` column to `agro_products` (e.g., `COW-001`, `GOAT-014`)
- Display the code prominently on every livestock card and detail page
- Booking dialog requires customer to confirm/enter the unique code
- Order/Booking record stores the unique code → once booked, that specific animal is marked **Reserved/Sold** and removed from listing
- Add `status` column (available / reserved / sold)

**Categories per PDF** (organize Agro into tabs):
- **Qurbani Livestock**: Cow, Goat, Buffalo (Mohish), Duck → with unique codes, **Book Now** only
- **Poultry**: Pahari Murgi (Hill Chicken), Fancy Hash & Murgi (Fancy Duck & Chicken) → Cart + Buy Now
- **Fruits**: Banana, Papaya, Dragon Fruit, Lemon → Cart + Buy Now
- **Vegetables**: Generic vegetables section → Cart + Buy Now

### 4. Captain Valley (Real Estate) — Refine per PDF
Current valley exists. Add PDF-specified items:
- Tagline: **Housing Society**
- Three offerings shown on overview: **Plot Booking**, **Invest in Plot**, **PWT Booking** (Plot With Title — registration/transfer service)
- Plot sizes restricted to PDF list: **2.5, 3, 5, 10, 20 Katha** (filter dropdown updated)
- "Invest in Plot" CTA → inquiry form for investors

### 5. Homepage Restructure
Replace the current 3-section layout with 4 module cards matching the PDF:
1. Captain Kingdom (Amusement Park)
2. Resort & Booking
3. Captain Agro (with livestock unique-code highlight)
4. Captain Valley (Housing Society)

Hero slider updated with one slide per module.

### 6. Navbar Update
New order: Home · Kingdom · Resort · Agro · Valley · About · Career · Blog · Contact
(Property/Captain Paradise residential merged into Valley as it overlaps with housing — OR kept separate if you prefer; see Question below)

## Technical Details

**Database migrations:**
```sql
-- New table
CREATE TABLE kingdom_attractions (id, name, description, type, price, image, sort_order, ...);

-- Agro updates
ALTER TABLE agro_products 
  ADD COLUMN unique_code TEXT UNIQUE,
  ADD COLUMN status TEXT DEFAULT 'available',
  ADD COLUMN subcategory TEXT; -- 'qurbani' | 'poultry' | 'fruit' | 'vegetable'

-- Seed: assign codes to existing cows/goats; add poultry/fruit/vegetable demo rows
```

**New/edited files (high level):**
- `src/pages/Kingdom.tsx` (new)
- `src/pages/resort/BookingFacilities.tsx` (new — unified booking)
- `src/pages/agro/AgroProducts.tsx` (tabbed by subcategory, unique-code display)
- `src/pages/agro/AgroProductDetail.tsx` (show + lock unique code on booking)
- `src/pages/valley/CaptainValley.tsx` (PWT/Invest blocks, restricted katha filter)
- `src/pages/Index.tsx` (4-module layout)
- `src/components/Navbar.tsx` (Kingdom link)
- `src/pages/admin/AdminDashboard.tsx` (Kingdom CRUD tab + agro unique-code field)

**Admin panel:** New "Kingdom" tab; Agro form gains `unique_code`, `subcategory`, and `status` fields; bookings list shows the locked unique code.

## Two Questions Before I Build

<lov-actions>
<lov-ask
  question="Should the existing Captain Paradise (12-storey apartment building) module stay as a separate section, or merge it into Captain Valley since the PDF lists Real Estate as one unified module?"
  option-1="Keep separate — Captain Paradise (apartments) and Captain Valley (plots) remain two independent menu items"
  option-2="Merge — Make Captain Valley the single 'Real Estate' hub containing both plots and the Captain Paradise building"
></lov-ask>

<lov-ask
  question="For the unique-code livestock booking, what should happen after a cow/goat is booked?"
  option-1="Mark as Reserved (still visible but disabled) until admin confirms payment, then mark Sold"
  option-2="Immediately hide from listing once booking is placed (admin can re-list if cancelled)"
></lov-ask>
</lov-actions>

