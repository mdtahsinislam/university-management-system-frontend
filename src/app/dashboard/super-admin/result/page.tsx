//D:\university-management-system-frontend\src\app\dashboard\admin\result\page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  TrendingUp,
  Users,
  GraduationCap,
  BookOpen,
  Building2,
  Library,
  ClipboardList,
  FileText,
  Wallet,
  Bell,
  Mail,
  Settings,
  UserCircle,
  Loader2,
  Search,
  RefreshCw,
} from "lucide-react";

const adminNav = [
  { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
  { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
  { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
  { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
  { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
  { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
  { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

type ResultRow = {
  id: string;
  studentId: string;
  email: string;
  courseCode: string;
  courseTitle?: string | null;
  semester: string;
  credit: number;
  midterm: number;
  final: number;
  assignment: number;
  ct: number;
  classMarks: number;
  total: number;
  grade?: string | null;
  gradePoint?: number | null;
  updatedAt?: string;
};

function GradeBadge({ grade }: { grade?: string | null }) {
  if (!grade) return <span className="text-slate-400">—</span>;
  const g = grade.toUpperCase();
  const color =
    g.startsWith("A")
      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
      : g.startsWith("B")
        ? "bg-sky-500/10 text-sky-600 border-sky-500/20"
        : g.startsWith("C")
          ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
          : g === "D"
            ? "bg-orange-500/10 text-orange-600 border-orange-500/20"
            : "bg-red-500/10 text-red-600 border-red-500/20";
  return (
    <span
      className={`inline-flex text-xs font-bold px-2 py-0.5 rounded-full border ${color}`}
    >
      {grade}
    </span>
  );
}

export default function AdminResultsPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<ResultRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [courseFilter, setCourseFilter] = useState("ALL");
  const [semesterFilter, setSemesterFilter] = useState("ALL");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/v1/results", {
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
        cache: "no-store",
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message || "Failed to load results");
        setRows([]);
        return;
      }
      setRows(json.data || []);
    } catch {
      setError("Network error");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessToken]);

  const courses = useMemo(() => {
    const set = new Set(rows.map((r) => r.courseCode).filter(Boolean));
    return ["ALL", ...Array.from(set).sort()];
  }, [rows]);

  const semesters = useMemo(() => {
    const set = new Set(rows.map((r) => r.semester).filter(Boolean));
    return ["ALL", ...Array.from(set).sort()];
  }, [rows]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (courseFilter !== "ALL" && r.courseCode !== courseFilter) return false;
      if (semesterFilter !== "ALL" && r.semester !== semesterFilter) return false;
      if (!s) return true;
      return (
        r.email?.toLowerCase().includes(s) ||
        r.studentId?.toLowerCase().includes(s) ||
        r.courseCode?.toLowerCase().includes(s) ||
        r.courseTitle?.toLowerCase().includes(s) ||
        r.grade?.toLowerCase().includes(s) ||
        r.semester?.toLowerCase().includes(s)
      );
    });
  }, [rows, q, courseFilter, semesterFilter]);

  return (
    <DashboardShell
      title="Results"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <p className="text-sm text-slate-500 mb-4">
        All student results · {rows.length} records
        {filtered.length !== rows.length ? ` · showing ${filtered.length}` : ""}
      </p>

      <div className="flex flex-col lg:flex-row gap-3 mb-4 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            className="input pl-10"
            placeholder="Search email, student ID, course, grade…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select
          className="input max-w-[180px]"
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        >
          {courses.map((c) => (
            <option key={c} value={c}>
              {c === "ALL" ? "All courses" : c}
            </option>
          ))}
        </select>
        <select
          className="input max-w-[180px]"
          value={semesterFilter}
          onChange={(e) => setSemesterFilter(e.target.value)}
        >
          {semesters.map((s) => (
            <option key={s} value={s}>
              {s === "ALL" ? "All semesters" : s}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => load()}
          className="btn-secondary inline-flex items-center gap-2 text-sm"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      {error && <p className="mb-3 text-sm text-red-500">{error}</p>}

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[1200px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-3">Student ID</th>
                <th className="px-3 py-3">Email</th>
                <th className="px-3 py-3">Course</th>
                <th className="px-3 py-3">Semester</th>
                <th className="px-3 py-3 text-center">Mid/20</th>
                <th className="px-3 py-3 text-center">Final/50</th>
                <th className="px-3 py-3 text-center">Asg/10</th>
                <th className="px-3 py-3 text-center">CT/10</th>
                <th className="px-3 py-3 text-center">Class/10</th>
                <th className="px-3 py-3 text-center">Total</th>
                <th className="px-3 py-3 text-center">Grade</th>
                <th className="px-3 py-3 text-center">GP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={12}
                    className="px-4 py-12 text-center text-slate-500"
                  >
                    No results yet. Instructors enter marks from Marks Entry.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr
                    key={r.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-3 py-3 font-mono text-xs whitespace-nowrap">
                      {r.studentId || "—"}
                    </td>
                    <td className="px-3 py-3 text-xs max-w-[160px] truncate">
                      {r.email}
                    </td>
                    <td className="px-3 py-3">
                      <span className="font-mono text-xs text-indigo-500">
                        {r.courseCode}
                      </span>
                      {r.courseTitle && (
                        <span className="block text-[11px] text-slate-400 truncate max-w-[140px]">
                          {r.courseTitle}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-xs whitespace-nowrap">
                      {r.semester}
                    </td>
                    <td className="px-3 py-3 text-center text-xs">{r.midterm}</td>
                    <td className="px-3 py-3 text-center text-xs">{r.final}</td>
                    <td className="px-3 py-3 text-center text-xs">
                      {r.assignment}
                    </td>
                    <td className="px-3 py-3 text-center text-xs">{r.ct}</td>
                    <td className="px-3 py-3 text-center text-xs">
                      {r.classMarks}
                    </td>
                    <td className="px-3 py-3 text-center font-semibold">
                      {r.total}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <GradeBadge grade={r.grade} />
                    </td>
                    <td className="px-3 py-3 text-center text-xs font-medium">
                      {r.gradePoint != null ? r.gradePoint.toFixed(2) : "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}