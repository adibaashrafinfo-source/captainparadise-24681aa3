-- Create qurbani_bookings table
CREATE TABLE public.qurbani_bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  address TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('solo', 'shared')),
  price_per_share NUMERIC,
  share_count INTEGER,
  total_price NUMERIC,
  budget TEXT,
  processing_option TEXT,
  note TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.qurbani_bookings ENABLE ROW LEVEL SECURITY;

-- Anyone can submit bookings
CREATE POLICY "Anyone can create qurbani bookings"
ON public.qurbani_bookings
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Only admins can view
CREATE POLICY "Admins can view qurbani bookings"
ON public.qurbani_bookings
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- Only admins can update (status changes)
CREATE POLICY "Admins can update qurbani bookings"
ON public.qurbani_bookings
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Only admins can delete
CREATE POLICY "Admins can delete qurbani bookings"
ON public.qurbani_bookings
FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Auto-update updated_at trigger
CREATE TRIGGER update_qurbani_bookings_updated_at
BEFORE UPDATE ON public.qurbani_bookings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();