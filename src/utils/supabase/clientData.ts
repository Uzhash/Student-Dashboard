import { createSupabaseBrowserClient } from "./client";

// We rely on Supabase's generated types (or lack thereof) for the project.
// To keep the demo functional and lint-clean, treat row shapes as unknown/any where needed.


type StudentInput = {
  id?: string;
  name: string;
  email: string;
  department_id: string;
  gpa: number;
  enrollment_year: number;
};

export async function upsertStudent(input: StudentInput) {
  const supabase = createSupabaseBrowserClient();

  if (input.id) {
    const { data, error } = await (supabase as any)
      .from("students")
      .update({


        name: input.name,
        email: input.email,
        department_id: input.department_id,
        gpa: input.gpa,
        enrollment_year: input.enrollment_year,
      })
      .eq("id", input.id)
      .select();

    if (error) throw error;
    return data?.[0] ?? null;
  }

  const { data, error } = await (supabase as any)
    .from("students")
    .insert({
      name: input.name,
      email: input.email,
      department_id: input.department_id,
      gpa: input.gpa,
      enrollment_year: input.enrollment_year,
    })
    .select();

  if (error) throw error;
  return data?.[0] ?? null;
}

export async function deleteStudent(id: string) {
  const supabase = createSupabaseBrowserClient();
  const { data, error } = await (supabase as any)
    .from("students")
    .delete()
    .eq("id", id)
    .select();

  if (error) throw error;
  return data;
}


export async function fetchStudents(args: {
  search?: string;
  departmentId?: string;
}) {
  const supabase = createSupabaseBrowserClient();

  let query = (supabase as any)
    .from("students")
    .select(
      "id, name, email, department_id, gpa, enrollment_year, created_at, departments(name)"
    )
    .order("created_at", { ascending: false });

  if (args.departmentId && args.departmentId !== "all") {
    query = query.eq("department_id", args.departmentId);
  }

  if (args.search && args.search.trim().length > 0) {
    query = query.ilike("name", `%${args.search.trim()}%`);
  }

  const { data, error } = await query;
  if (error) throw error;

  return (data ?? []).map((s: any) => ({
    ...s,
    departmentName: s.departments?.name ?? "-",
  }));
}

