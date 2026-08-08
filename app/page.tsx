import * as React from "react";
import Navbar from "../src/components/Navbar";
import StatCard from "../src/components/StatCard";
import { fetchDashboardStats } from "../src/utils/supabase/serverStats";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const stats = await fetchDashboardStats();

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/15 via-transparent to-transparent">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
          <p className="text-sm text-zinc-400">Overview of student records.</p>
        </div>

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard title="Total Students" value={String(stats.totalStudents)} subtitle="Registered learners" />
          <StatCard title="Average GPA" value={stats.avgGpa.toFixed(2)} subtitle="All departments" />
          <StatCard
            title="Departments"
            value={String(stats.countByDept.length)}
            subtitle="Active department groups"
          />
        </section>

        <section className="mt-6">
          <div className="rounded-3xl border border-white/10 bg-black/20 backdrop-blur-xl p-5 shadow-[0_0_60px_rgba(99,102,241,0.15)]">
            <div className="text-sm text-zinc-300">Students per department</div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {stats.countByDept.map((d) => (
                <div key={d.departmentId} className="glass-card rounded-2xl p-5">
                  <div className="text-sm text-zinc-300">{d.departmentName}</div>
                  <div className="mt-2 text-2xl font-semibold text-white">{d.count}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

