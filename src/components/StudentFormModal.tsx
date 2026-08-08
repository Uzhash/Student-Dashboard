"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import GlassModal from "./GlassModal";
import { upsertStudent } from "../utils/supabase/clientData";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  department_id: z.string().min(1, "Department is required"),
  gpa: z.number().min(0, "GPA must be >= 0").max(4, "GPA must be <= 4"),
  enrollment_year: z
    .number()
    .int("Enrollment year must be an integer")
    .min(1900, "Year is too early")
    .max(2100, "Year is too late"),
});

type FormValues = z.infer<typeof schema>;

type DepartmentOption = { id: string; name: string | null };

type StudentInitial = {
  id?: string;
  name: string;
  email: string;
  department_id: string;
  gpa: number;
  enrollment_year: number;
};

export default function StudentFormModal(props: {
  open: boolean;
  mode: "add" | "edit";
  initial?: StudentInitial | null;
  departments: DepartmentOption[];
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [busy, setBusy] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      department_id: "",
      gpa: 0,
      enrollment_year: new Date().getFullYear(),
    },
  });

  React.useEffect(() => {
    if (!props.open) return;
    reset({
      name: props.initial?.name ?? "",
      email: props.initial?.email ?? "",
      department_id: props.initial?.department_id ?? "",
      gpa: props.initial?.gpa ?? 0,
      enrollment_year:
        props.initial?.enrollment_year ?? new Date().getFullYear(),
    });
  }, [props.open, props.initial, reset]);

  return (
    <GlassModal
      open={props.open}
      title={props.mode === "add" ? "Add Student" : "Edit Student"}
      description="All fields are required."
      onClose={props.onClose}
    >
      <form
        className="grid grid-cols-1 gap-4"
        onSubmit={handleSubmit(async (values) => {
          setBusy(true);
          try {
            await upsertStudent({
              id: props.initial?.id,
              ...values,
            });
            props.onSuccess();
          } finally {
            setBusy(false);
          }
        })}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <div className="text-sm text-zinc-200">Name</div>
            <input
              className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-500 ring-0 focus:border-indigo-400/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
              placeholder="Jane Doe"
              {...register("name")}
              disabled={busy}
            />
            {errors.name ? (
              <div className="mt-1 text-xs text-rose-300">{errors.name.message}</div>
            ) : null}
          </label>

          <label className="block">
            <div className="text-sm text-zinc-200">Email</div>
            <input
              className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-500 ring-0 focus:border-indigo-400/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
              placeholder="jane@example.com"
              {...register("email")}
              disabled={busy}
            />
            {errors.email ? (
              <div className="mt-1 text-xs text-rose-300">{errors.email.message}</div>
            ) : null}
          </label>

          <label className="block">
            <div className="text-sm text-zinc-200">Department</div>
            <select
              className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white ring-0 focus:border-indigo-400/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
              {...register("department_id")}
              disabled={busy}
            >
              <option value="">Select department</option>
              {props.departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name ?? "(Unnamed)"}
                </option>
              ))}
            </select>
            {errors.department_id ? (
              <div className="mt-1 text-xs text-rose-300">{errors.department_id.message}</div>
            ) : null}
          </label>

          <label className="block">
            <div className="text-sm text-zinc-200">GPA</div>
            <input
              type="number"
              step="0.1"
              className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-500 ring-0 focus:border-indigo-400/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
              {...register("gpa", { valueAsNumber: true })}
              disabled={busy}
            />
            {errors.gpa ? (
              <div className="mt-1 text-xs text-rose-300">{errors.gpa.message}</div>
            ) : null}
          </label>

          <label className="block">
            <div className="text-sm text-zinc-200">Enrollment Year</div>
            <input
              type="number"
              className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-500 ring-0 focus:border-indigo-400/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
              {...register("enrollment_year", { valueAsNumber: true })}
              disabled={busy}
            />
            {errors.enrollment_year ? (
              <div className="mt-1 text-xs text-rose-300">{errors.enrollment_year.message}</div>
            ) : null}
          </label>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={props.onClose}
            className="rounded-xl px-4 py-2 text-sm text-zinc-200 hover:bg-white/5 ring-1 ring-transparent hover:ring-white/10"
            disabled={busy}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-gradient-to-r from-indigo-500/30 via-sky-500/30 to-purple-500/30 px-5 py-2 text-sm font-medium text-white ring-1 ring-white/15 hover:from-indigo-500/40 hover:via-sky-500/40 hover:to-purple-500/40"
          >
            {busy
              ? "Saving..."
              : props.mode === "add"
                ? "Add Student"
                : "Save Changes"}
          </button>
        </div>
      </form>
    </GlassModal>
  );
}

