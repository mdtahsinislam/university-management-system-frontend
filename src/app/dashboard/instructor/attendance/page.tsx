"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, Calendar, GraduationCap, Users,
  Bell, UserCircle, TrendingUp, Building2, Check, X,
} from "lucide-react";

const instructorNav = [
  { href: "/dashboard/instructor", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/instructor/courses", label: "My Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/instructor/sections", label: "Sections", icon: <Building2 size={15} /> },
  { href: "/dashboard/instructor/students", label: "Students", icon: <Users size={15} /> },
  { href: "/dashboard/instructor/attendance", label: "Attendance", icon: <Calendar size={15} /> },
  { href: "/dashboard/instructor/exams", label: "Exams", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/instructor/marks", label: "Marks Entry", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/instructor/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/instructor/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

type Row = { id: string; name: string; status: "PRESENT" | "ABSENT" | null };

const initial: Row[] = [
  { id: "2024-001", name: "Rahim Ahmed", status: null },
  { id: "2024-014", name: "Nusrat Jahan", status: null },
  { id: "2024-022", name: "Karim Hasan", status: null },
  { id: "2023-088", name: "Sadia Islam", status: null },
];

export default function InstructorAttendancePage() {
  const [rows, setRows] = useState(initial);
  const [saved, setSaved] = useState(false);

  function setStatus(id: string, status: "PRESENT" | "ABSENT") {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
    setSaved(false);
  }

  function save() {
    // later: POST /api/v1/attendance
    setSaved(true);
  }

  return (
    <DashboardShell title="Take Attendance" nav={instructorNav} allowedRoles={["INSTRUCTOR"]}>
      <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
        <span className="font-mono text-indigo-500">CSE-310</span>
        <span className="text-slate-400">·</span>
        <span>Section A</span>
        <span className="text-slate-400">·</span>
        <span className="text-slate-500">{new Date().toLocaleDateString("en-GB")}</span>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden mb-4">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
                <td className="px-4 py-3 font-medium">{r.name}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStatus(r.id, "PRESENT")}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        r.status === "PRESENT"
                          ? "bg-emerald-500/15 text-emerald-600 border-emerald-500/30"
                          : "border-slate-200 dark:border-white/10 text-slate-500 hover:bg-emerald-500/10"
                      }`}
                    >
                      <Check size={14} /> Present
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatus(r.id, "ABSENT")}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        r.status === "ABSENT"
                          ? "bg-red-500/15 text-red-600 border-red-500/30"
                          : "border-slate-200 dark:border-white/10 text-slate-500 hover:bg-red-500/10"
                      }`}
                    >
                      <X size={14} /> Absent
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={save} className="btn-primary text-sm px-5 py-2.5">
          Save attendance
        </button>
        {saved && (
          <span className="text-sm text-emerald-600 font-medium">Saved (demo)</span>
        )}
      </div>
    </DashboardShell>
  );
}