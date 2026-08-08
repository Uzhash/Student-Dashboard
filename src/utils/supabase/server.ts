import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { type Database } from "./types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};

export function createSupabaseServerClient() {
  // This app only uses anon client-side operations; SSR cookies integration
  // is intentionally minimal to avoid Next runtime coupling.
  return createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookieOptions,
    cookies: {
      get() {
        return undefined;
      },
      set() {
        // noop
      },
      remove() {
        // noop
      },
    },
  });
}

