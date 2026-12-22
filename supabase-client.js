// KerriPlay — Supabase client bootstrap.
// Public browser key only. Never place service_role/secret keys in this file.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.90.0";

export const SUPABASE_URL = "https://vbabdmhjffelpyoprdiu.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_rV2OXtqMfpshj30_q-giUw_asmZJ_gn";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: window.localStorage,
    storageKey: "kerriplay-supabase-auth"
  },
  realtime: {
    params: { eventsPerSecond: 10 }
  }
});

// KRP login IDs stay hidden from the user-facing email/password flow.
// The same mapping must be used for both sign-up and sign-in.
export function loginIdToEmail(value) {
  const raw = String(value || "").trim();
  if (raw.includes("@")) return raw.toLowerCase();
  const id = raw.toUpperCase();
  if (!/^KRP-[A-HJ-NP-Z2-9]{5}-[A-HJ-NP-Z2-9]{5}$/.test(id)) {
    throw new Error("Введите логин KRP-XXXXX-XXXXX.");
  }
  return id.replace(/-/g, "").toLowerCase() + "@accounts.kerriplay.invalid";
}

export function normalizeUsername(value) {
  return String(value || "").trim().replace(/^@/, "").toLocaleLowerCase("ru");
}

export function supabaseError(error) {
  if (!error) return "Неизвестная ошибка.";
  const message = String(error.message || "");
  if (/Invalid login credentials/i.test(message)) return "Неверный логин или пароль.";
  if (/User already registered/i.test(message)) return "Этот логин уже зарегистрирован.";
  if (/duplicate key|unique constraint/i.test(message)) return "Этот юзернейм уже занят.";
  if (/Email not confirmed/i.test(message)) return "Подтвердите почту в настройках аккаунта.";
  if (/network|fetch failed|Failed to fetch/i.test(message)) return "Нет соединения. Проверьте интернет.";
  return message || "Не удалось выполнить запрос.";
}
