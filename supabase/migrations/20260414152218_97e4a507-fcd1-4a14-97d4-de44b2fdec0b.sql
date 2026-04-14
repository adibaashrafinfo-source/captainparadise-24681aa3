INSERT INTO storage.buckets (id, name, public) VALUES ('uploads', 'uploads', true);

CREATE POLICY "Public read access for uploads" ON storage.objects FOR SELECT USING (bucket_id = 'uploads');

CREATE POLICY "Allow uploads" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'uploads');

CREATE POLICY "Allow update uploads" ON storage.objects FOR UPDATE USING (bucket_id = 'uploads');

CREATE POLICY "Allow delete uploads" ON storage.objects FOR DELETE USING (bucket_id = 'uploads');