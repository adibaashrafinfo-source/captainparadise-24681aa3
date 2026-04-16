
CREATE TABLE public.plots (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  plot_number TEXT NOT NULL,
  size_katha NUMERIC NOT NULL DEFAULT 3,
  price_per_katha NUMERIC NOT NULL DEFAULT 0,
  total_price NUMERIC GENERATED ALWAYS AS (size_katha * price_per_katha) STORED,
  status TEXT NOT NULL DEFAULT 'available',
  type TEXT NOT NULL DEFAULT 'ongoing',
  location TEXT,
  image TEXT,
  description TEXT,
  features TEXT[] DEFAULT '{}'::text[],
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.plots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view plots" ON public.plots FOR SELECT USING (true);
CREATE POLICY "Admins can insert plots" ON public.plots FOR INSERT WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update plots" ON public.plots FOR UPDATE USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete plots" ON public.plots FOR DELETE USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_plots_updated_at BEFORE UPDATE ON public.plots FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
