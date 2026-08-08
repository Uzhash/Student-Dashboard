/*
  Minimal Supabase Database typing.
  Update these fields to match your Supabase schema if needed.
*/

declare module "@supabase/ssr" {
  // minimal augmentation just to satisfy generics in createBrowserClient/createServerClient.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface SupabaseClient<TDatabase> {}

}

export type Database = {

  public: {
    Tables: {
      departments: {
        Row: {
          id: string;
          name: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          name?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          name?: string | null;
          created_at?: string | null;
        };
      };
      students: {
        Row: {
          id: string;
          name: string | null;
          email: string | null;
          department_id: string | null;
          gpa: number | null;
          enrollment_year: number | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          name?: string | null;
          email?: string | null;
          department_id?: string | null;
          gpa?: number | null;
          enrollment_year?: number | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          name?: string | null;
          email?: string | null;
          department_id?: string | null;
          gpa?: number | null;
          enrollment_year?: number | null;
          created_at?: string | null;
        };
      };
    };
  };
};

