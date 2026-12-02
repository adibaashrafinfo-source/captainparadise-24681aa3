DROP POLICY IF EXISTS "Anyone can create orders" ON public.orders;
CREATE POLICY "Anyone can create orders" ON public.orders FOR INSERT TO anon, authenticated
WITH CHECK (status = 'pending' AND (user_id IS NULL OR user_id = (select auth.uid()))
  AND length(customer_name) BETWEEN 1 AND 200 AND length(phone) BETWEEN 5 AND 30 AND total_price >= 0);

DROP POLICY IF EXISTS "Anyone can create bookings" ON public.bookings;
CREATE POLICY "Anyone can create bookings" ON public.bookings FOR INSERT TO anon, authenticated
WITH CHECK (status = 'pending' AND (user_id IS NULL OR user_id = (select auth.uid()))
  AND length(guest_name) BETWEEN 1 AND 200 AND length(phone) BETWEEN 5 AND 30 AND total_price >= 0 AND guests BETWEEN 1 AND 1000);

DROP POLICY IF EXISTS "Anyone can create qurbani bookings" ON public.qurbani_bookings;
CREATE POLICY "Anyone can create qurbani bookings" ON public.qurbani_bookings FOR INSERT TO anon, authenticated
WITH CHECK (status = 'pending' AND length(name) BETWEEN 1 AND 200 AND length(mobile) BETWEEN 5 AND 30
  AND length(address) BETWEEN 1 AND 1000 AND coalesce(length(note),0) <= 2000);

DROP POLICY IF EXISTS "Anyone can create investment bookings" ON public.investment_bookings;
CREATE POLICY "Anyone can create investment bookings" ON public.investment_bookings FOR INSERT TO anon, authenticated
WITH CHECK (status = 'pending' AND length(name) BETWEEN 1 AND 200 AND length(phone) BETWEEN 5 AND 30
  AND share_count BETWEEN 1 AND 10000 AND total_amount >= 0 AND coalesce(length(note),0) <= 2000);

DROP POLICY IF EXISTS "Anyone can submit contact inquiries" ON public.contact_inquiries;
CREATE POLICY "Anyone can submit contact inquiries" ON public.contact_inquiries FOR INSERT TO anon, authenticated
WITH CHECK (length(name) BETWEEN 1 AND 200 AND length(email) BETWEEN 3 AND 255 AND length(message) BETWEEN 1 AND 5000
  AND coalesce(length(phone),0) <= 30 AND coalesce(length(subject),0) <= 300);

DROP POLICY IF EXISTS "Anyone can submit job applications" ON public.job_applications;
CREATE POLICY "Anyone can submit job applications" ON public.job_applications FOR INSERT TO anon, authenticated
WITH CHECK (length(name) BETWEEN 1 AND 200 AND length(email) BETWEEN 3 AND 255 AND length(phone) BETWEEN 5 AND 30
  AND length(job_title) BETWEEN 1 AND 300 AND coalesce(length(cover_letter),0) <= 10000);

DROP POLICY IF EXISTS "Anyone can insert order items" ON public.order_items;
CREATE POLICY "Anyone can insert order items" ON public.order_items FOR INSERT TO anon, authenticated
WITH CHECK (quantity BETWEEN 1 AND 1000 AND price >= 0 AND EXISTS (
  SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.status = 'pending' AND o.created_at > now() - interval '1 hour'));

DROP POLICY IF EXISTS "Anyone can view order items" ON public.order_items;
CREATE POLICY "Anyone can view order items" ON public.order_items FOR SELECT TO anon, authenticated
USING (order_id IN (SELECT id FROM public.orders));

DROP POLICY IF EXISTS "Allow uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow update uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow delete uploads" ON storage.objects;
CREATE POLICY "Visitors upload CVs, admins upload anything" ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'uploads' AND ((storage.foldername(name))[1] = 'cvs' OR public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update uploads" ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'uploads' AND public.has_role((select auth.uid()), 'admin'))
WITH CHECK (bucket_id = 'uploads' AND public.has_role((select auth.uid()), 'admin'));
CREATE POLICY "Admins delete uploads" ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'uploads' AND public.has_role((select auth.uid()), 'admin'));