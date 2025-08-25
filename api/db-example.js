import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,      // bisa ganti ke SUPABASE_URL kalau mau
  process.env.SUPABASE_SERVICE_ROLE   // service role: SERVER ONLY!
);

export default async function handler(req, res) {
  try {
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .limit(5);
    if (error) throw error;
    res.status(200).json({ data });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
