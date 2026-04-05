import { serve } from "https://deno.land/std/http/server.ts";

const SUPABASE_URL = "https://cndpsnmkltbbqbtiapbk.supabase.co";
const SUPABASE_KEY = "sb_publishable_Ui6HSV88Fq1VfyrI4_cYmg_37Ie7tLa";

serve(async (req) => {
  if (req.method === "POST") {
    const data = await req.json();

    const res = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`
      },
      body: JSON.stringify({
        product_link: data.link,
        customer_name: data.name,
        address: data.address,
        status: "pending"
      })
    });

    const result = await res.text();

    return new Response(result, {
      headers: { "Content-Type": "application/json" }
    });
  }

  return new Response("API Running 🚀");
});
