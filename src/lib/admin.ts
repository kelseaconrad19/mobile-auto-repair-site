import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase";

export async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase.from("admin_profiles").select("*").eq("id", user.id).maybeSingle();

  if (!profile) redirect("/admin/login");

  return { supabase, user, profile };
}

export async function getMaybeAdmin() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) return { supabase, user: null, profile: null };

  const { data: profile } = await supabase.from("admin_profiles").select("*").eq("id", user.id).maybeSingle();
  return { supabase, user, profile };
}
