import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface DbPropertyUnit {
  id: string;
  name: string;
  size: string;
  price: number;
  floor_plan: string | null;
  beds: number;
  living: number;
  dining: number;
  kitchen: number;
  toilets: number;
  balconies: number;
  parking: boolean;
  description: string | null;
  sort_order: number;
}

export interface DbResortPackage {
  id: string;
  name: string;
  type: string;
  price: number;
  image: string | null;
  description: string | null;
  includes: string[] | null;
  duration: string | null;
  max_guests: number;
  sort_order: number;
}

export interface DbAgroProduct {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  unique_code: string | null;
  status: string;
  price: number;
  image: string | null;
  images: string[] | null;
  description: string | null;
  weight: string | null;
  age: string | null;
  breed: string | null;
  health: string | null;
  sort_order: number;
}

export interface DbKingdomAttraction {
  id: string;
  name: string;
  description: string | null;
  type: string;
  price: number;
  image: string | null;
  images: string[] | null;
  sort_order: number;
}

export function usePropertyUnits() {
  const [data, setData] = useState<DbPropertyUnit[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from("property_units").select("*").order("sort_order").then(({ data }) => {
      if (data) setData(data as DbPropertyUnit[]);
      setLoading(false);
    });
  }, []);
  return { units: data, loading };
}

export function useResortPackages() {
  const [data, setData] = useState<DbResortPackage[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from("resort_packages").select("*").order("sort_order").then(({ data }) => {
      if (data) setData(data as DbResortPackage[]);
      setLoading(false);
    });
  }, []);
  return { packages: data, loading };
}

export function useAgroProducts() {
  const [data, setData] = useState<DbAgroProduct[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from("agro_products").select("*").order("sort_order").then(({ data }) => {
      if (data) setData(data as DbAgroProduct[]);
      setLoading(false);
    });
  }, []);
  return { products: data, loading };
}

export function useKingdomAttractions() {
  const [data, setData] = useState<DbKingdomAttraction[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from("kingdom_attractions").select("*").order("sort_order").then(({ data }) => {
      if (data) setData(data as DbKingdomAttraction[]);
      setLoading(false);
    });
  }, []);
  return { attractions: data, loading };
}
