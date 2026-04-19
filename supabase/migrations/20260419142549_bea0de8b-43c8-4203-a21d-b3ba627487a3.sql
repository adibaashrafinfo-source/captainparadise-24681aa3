
DROP POLICY IF EXISTS "Anyone can create orders" ON public.orders;
CREATE POLICY "Anyone can create orders" ON public.orders
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can insert order items" ON public.order_items;
CREATE POLICY "Anyone can insert order items" ON public.order_items
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can view order items" ON public.order_items;
CREATE POLICY "Anyone can view order items" ON public.order_items
  FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Anyone can create bookings" ON public.bookings;
CREATE POLICY "Anyone can create bookings" ON public.bookings
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can submit contact inquiries" ON public.contact_inquiries;
CREATE POLICY "Anyone can submit contact inquiries" ON public.contact_inquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can submit job applications" ON public.job_applications;
CREATE POLICY "Anyone can submit job applications" ON public.job_applications
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Translate Bangla product data to English
UPDATE public.agro_products SET
  name = 'Deshi Chicken',
  description = 'Pure deshi chicken raised on natural feed. Unmatched in taste and nutrition.',
  weight = '1.2-1.5 kg'
WHERE id = '65aed3ef-b0d6-4c4f-be3a-f61a775b6a6f';

UPDATE public.agro_products SET
  name = 'Pati Duck',
  description = 'Authentic deshi duck raised in village ponds. Fresh and healthy.',
  weight = '1.8-2.2 kg'
WHERE id = '744c6292-eb4b-43bb-b76c-de4704f6f35e';

UPDATE public.agro_products SET
  name = 'Organic Honey (1 kg)',
  description = 'Pure honey from the Sundarbans. 100% natural, no adulteration.',
  weight = '1 kg'
WHERE id = '43959324-6af7-4227-8916-3fd344e9da1c';

UPDATE public.agro_products SET
  name = 'Organic Mustard Oil (1 Litre)',
  description = 'Pure mustard oil cold-pressed in a wooden ghani.',
  weight = '1 Litre'
WHERE id = '6ca32c69-7d48-4623-ae60-c25f5f4f672b';

UPDATE public.agro_products SET
  name = 'Organic Ghee (500 g)',
  description = 'Authentic ghee made from pure cow milk.',
  weight = '500 g'
WHERE id = 'c08721ba-ca11-4502-b5f9-3ac3cbe2abf6';
