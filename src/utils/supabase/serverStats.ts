import { createSupabaseServerClient } from "./server";


export async function fetchDashboardStats() {
  console.log("[fetchDashboardStats] fetching latest stats");
  const supabase = createSupabaseServerClient();

  const [{ data: students, error: studentsErr }, { data: departments, error: departmentsErr }] =
    await Promise.all([
      supabase.from("students").select("gpa, department_id"),
      supabase.from("departments").select("id, name"),
    ]);

  if (studentsErr) throw studentsErr;
  if (departmentsErr) throw departmentsErr;

  const totalStudents = students?.length ?? 0;

  const avgGpa =
    totalStudents === 0
      ? 0
      : (students ?? []).reduce((sum: number, s: any) => sum + (s.gpa ?? 0), 0) /
        totalStudents;

  const countByDept = (departments ?? []).map((d: any) => {
    const count = (students ?? []).filter((s: any) => s.department_id === d.id)
      .length;
    return {
      departmentId: d.id as string,
      departmentName: (d.name as string | null) ?? "(Unnamed)",
      count,
    };
  });

  return {
    totalStudents,
    avgGpa,
    countByDept,
  };
}

