"use client";

import * as React from "react";
import StudentFormModal from "../../src/components/StudentFormModal";
import ConfirmDialog from "../../src/components/ConfirmDialog";

import Navbar from "../../src/components/Navbar";
import { fetchDepartments } from "../../src/utils/supabase/serverData";
import { deleteStudent, fetchStudents } from "../../src/utils/supabase/clientData";

type DepartmentOption = { id: string; name: string | null };

type StudentRow = {
  id: string;
  name: string;
  email: string;
  department_id: string;
  gpa: number | null;
  enrollment_year: number | null;
  created_at: string | null;
  departmentName: string;
};

export default function StudentsPage() {
  const [departments, setDepartments] = React.useState<DepartmentOption[]>([]);
  const [loading, setLoading] = React.useState(true);

  const [search, setSearch] = React.useState("");
  const [departmentId, setDepartmentId] = React.useState<string>("all");
  const [rows, setRows] = React.useState<StudentRow[]>([]);
  const [reloadTick, setReloadTick] = React.useState(0);

  const [formOpen, setFormOpen] = React.useState(false);
  const [formMode, setFormMode] = React.useState<"add" | "edit">("add");
  const [editing, setEditing] = React.useState<StudentRow | null>(null);

  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [pendingDelete, setPendingDelete] = React.useState<StudentRow | null>(null);
  const [deleteBusy, setDeleteBusy] = React.useState(false);


  React.useEffect(() => {
    (async () => {
      const deps = await fetchDepartments();
      setDepartments(deps);
      setLoading(false);
    })();
  }, []);

  React.useEffect(() => {
    if (loading) return;
    (async () => {
      const data = await fetchStudents({ search, departmentId });
      setRows(data as StudentRow[]);
    })();
  }, [search, departmentId, loading, reloadTick]);

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/15 via-transparent to-transparent">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-white">Students</h1>
            <p className="mt-1 text-sm text-zinc-400">Search by name and filter by department.</p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setFormMode("add");
              setFormOpen(true);
            }}
            className="rounded-2xl bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/15 hover:bg-white/15"
          >
            + Add Student
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <label className="block text-sm text-zinc-300">Search</label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type a student name..."
              className="mt-1 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-400/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
            />
          </div>

          <div className="sm:col-span-1">
            <label className="block text-sm text-zinc-300">Department</label>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              className="mt-1 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-2 text-sm text-white focus:border-indigo-400/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
            >
              <option value="all">All departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name ?? "(Unnamed)"}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-1">
            <label className="block text-sm text-zinc-300">&nbsp;</label>
            <button
              type="button"
              onClick={() => setReloadTick((t) => t + 1)}
              className="mt-1 w-full rounded-2xl bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/15 hover:bg-white/15"
            >
              Refresh
            </button>
          </div>
        </div>

        <section className="mt-6 rounded-3xl border border-white/10 bg-black/20 backdrop-blur-xl shadow-[0_0_60px_rgba(99,102,241,0.15)]">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">

              <thead className="bg-white/5 text-xs uppercase tracking-wider text-zinc-300">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3">GPA</th>
                  <th className="px-4 py-3">Year</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-zinc-200">
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-zinc-400">
                      No students found.
                    </td>
                  </tr>
                ) : null}

                {rows.map((s) => (
                  <tr
                    key={s.id}
                    className="group cursor-pointer hover:bg-white/5"
                    onClick={() => {
                      setEditing(s);
                      setFormMode("edit");
                      setFormOpen(true);
                    }}
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-white/95">{s.name}</div>
                    </td>
                    <td className="px-4 py-3 text-zinc-300">{s.email}</td>
                    <td className="px-4 py-3 text-zinc-300">{s.departmentName}</td>
                    <td className="px-4 py-3 text-zinc-300">{s.gpa ?? "-"}</td>
                    <td className="px-4 py-3 text-zinc-300">{s.enrollment_year ?? "-"}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        className="rounded-xl px-3 py-1.5 text-xs font-medium text-rose-200 ring-1 ring-rose-500/30 hover:bg-rose-500/15"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPendingDelete(s);
                          setConfirmOpen(true);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-4 text-xs text-zinc-500">Tip: click a row to edit.</div>

        <StudentFormModal
          open={formOpen}
          mode={formMode}
          initial={
            editing
              ? {
                  id: editing.id,
                  name: editing.name,
                  email: editing.email,
                  department_id: editing.department_id,
                  gpa: editing.gpa ?? 0,
                  enrollment_year: editing.enrollment_year ?? new Date().getFullYear(),
                }
              : null
          }
          departments={departments}
          onClose={() => setFormOpen(false)}
          onSuccess={() => {
            setFormOpen(false);
            setReloadTick((t) => t + 1);
          }}
        />

        <ConfirmDialog
          open={confirmOpen}
          danger
          title="Delete student?"
          description={pendingDelete ? `This will permanently remove ${pendingDelete.name}.` : undefined}
          confirmLabel={deleteBusy ? "Deleting..." : "Delete"}

          onClose={() => {
            setConfirmOpen(false);
            setPendingDelete(null);
          }}
          onConfirm={async () => {
            if (!pendingDelete) return;
            try {
              setDeleteBusy(true);

              console.log("[deleteStudent] deleting", { id: pendingDelete.id });
              await deleteStudent(pendingDelete.id);
              console.log("[deleteStudent] deleted", { id: pendingDelete.id });
              setConfirmOpen(false);
              setPendingDelete(null);
              setReloadTick((t) => t + 1);
            } catch (e) {
              console.error("[deleteStudent] failed", e);
              alert("Delete failed. Check console for details.");
              throw e;
            } finally {
              setDeleteBusy(false);
            }
          }}
        />
      </main>
    </div>
  );
}

