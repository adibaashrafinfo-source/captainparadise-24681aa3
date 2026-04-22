-- 1. New kingdom_attractions table
CREATE TABLE public.kingdom_attractions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL DEFAULT 'ride',
  price NUMERIC NOT NULL DEFAULT 0,
  image TEXT,
  images TEXT[] DEFAULT '{}'::text[],
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.kingdom_attractions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view kingdom attractions"
  ON public.kingdom_attractions FOR SELECT USING (true);

CREATE POLICY "Admins can insert kingdom attractions"
  ON public.kingdom_attractions FOR INSERT
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update kingdom attractions"
  ON public.kingdom_attractions FOR UPDATE
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete kingdom attractions"
  ON public.kingdom_attractions FOR DELETE
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_kingdom_attractions_updated_at
  BEFORE UPDATE ON public.kingdom_attractions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 2. Agro product updates
ALTER TABLE public.agro_products
  ADD COLUMN unique_code TEXT,
  ADD COLUMN status TEXT NOT NULL DEFAULT 'available',
  ADD COLUMN subcategory TEXT NOT NULL DEFAULT 'qurbani';

CREATE UNIQUE INDEX agro_products_unique_code_key
  ON public.agro_products(unique_code) WHERE unique_code IS NOT NULL;

-- 3. Bookings: add unique_code reference for livestock
ALTER TABLE public.bookings
  ADD COLUMN unique_code TEXT;