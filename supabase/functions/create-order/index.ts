import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { z } from "https://esm.sh/zod@3.25.76";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const orderItemSchema = z.object({
  product_id: z.string().uuid(),
  product_name: z.string().trim().min(1).max(200),
  price: z.number().positive().max(10000000),
  quantity: z.number().int().positive().max(100),
});

const payloadSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(20),
  alternatePhone: z.string().trim().max(20).optional().or(z.literal("")),
  delivery: z.enum(["pickup", "delivery"]),
  payment: z.enum(["bkash", "nagad", "cod"]),
  addressLine: z.string().trim().max(255).optional().or(z.literal("")),
  area: z.string().trim().max(120).optional().or(z.literal("")),
  city: z.string().trim().max(120).optional().or(z.literal("")),
  postalCode: z.string().trim().max(20).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  items: z.array(orderItemSchema).min(1).max(50),
}).superRefine((data, ctx) => {
  if (data.delivery === "delivery") {
    if (!data.addressLine) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["addressLine"], message: "Delivery address is required" });
    }
    if (!data.city) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["city"], message: "City or district is required" });
    }
  }
});

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const body = await req.json();
    const parsed = payloadSchema.safeParse(body);

    if (!parsed.success) {
      return new Response(JSON.stringify({ error: parsed.error.issues[0]?.message || "Invalid order payload" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = parsed.data;
    const orderId = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    const totalPrice = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const formattedAddress = [data.addressLine, data.area, data.city, data.postalCode].filter(Boolean).join(", ");
    const addressNotes = [
      `Email: ${data.email}`,
      data.alternatePhone ? `Alt Phone: ${data.alternatePhone}` : null,
      formattedAddress ? `Address: ${formattedAddress}` : data.delivery === "pickup" ? "Pickup order" : null,
      data.notes ? `Notes: ${data.notes}` : null,
    ].filter(Boolean).join(" | ");

    const { error: orderError } = await supabase.from("orders").insert({
      id: orderId,
      customer_name: data.customerName,
      phone: data.phone,
      address: addressNotes || null,
      delivery_option: data.delivery,
      payment_method: data.payment,
      total_price: totalPrice,
      status: "pending",
    });

    if (orderError) {
      throw orderError;
    }

    const orderItems = data.items.map((item) => ({
      order_id: orderId,
      product_id: item.product_id,
      product_name: item.product_name,
      price: item.price,
      quantity: item.quantity,
    }));

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems);

    if (itemsError) {
      await supabase.from("orders").delete().eq("id", orderId);
      throw itemsError;
    }

    return new Response(JSON.stringify({
      success: true,
      order: {
        id: orderId,
        customer_name: data.customerName,
        email: data.email,
        phone: data.phone,
        alternate_phone: data.alternatePhone || undefined,
        address: addressNotes || null,
        address_line: data.addressLine || undefined,
        area: data.area || undefined,
        city: data.city || undefined,
        postal_code: data.postalCode || undefined,
        notes: data.notes || undefined,
        delivery_option: data.delivery,
        payment_method: data.payment,
        total_price: totalPrice,
        status: "pending",
        created_at: createdAt,
        order_items: orderItems.map((item, index) => ({
          id: `${orderId}-${index + 1}`,
          product_name: item.product_name,
          price: item.price,
          quantity: item.quantity,
        })),
      },
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message || "Failed to create order" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
