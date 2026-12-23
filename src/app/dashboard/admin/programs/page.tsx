

//D:\university-management-system-frontend\src\app\dashboard\admin\programs\page.tsx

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
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";

const adminNav = [
  { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
  { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
  { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
  { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
  { href: "/dashboard/admin/programs", label: "Programs", icon: <BookOpen size={15} /> },
  { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
  { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
  { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

type Row = {
  programId: string;
  deptCode: string;
  deptName: string;
  programName: string;
  duration: string;
  seats: number;
};

const empty = {
  code: "",
  name: "",
  programName: "",
  duration: "4 years",
  seats: "40",
};

export default function AdminProgramsPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");

  async function load() {
    setLoading(true);
    setErr("");
    try {
      const res = await fetch("/api/v1/programs", { cache: "no-store" });
      const json = await res.json();
      const list: Row[] = [];
      for (const d of json.data || []) {
        for (const p of d.programs || []) {
          list.push({
            programId: p.id,
            deptCode: d.code,
            deptName: d.name,
            programName: p.name,
            duration: p.duration,
            seats: p.seats,
          });
        }
      }
      setRows(list);
    } catch {
      setErr("Failed to load");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return rows;
    return rows.filter(
      (r) =>
        r.deptCode.toLowerCase().includes(s) ||
        r.deptName.toLowerCase().includes(s) ||
        r.programName.toLowerCase().includes(s)
    );
  }, [rows, q]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setMsg("");
    setSaving(true);
    try {
      const res = await fetch("/api/v1/programs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({
          code: form.code,
          name: form.name,
          programName: form.programName,
          duration: form.duration,
          seats: Number(form.seats) || 40,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErr(json.message || "Failed");
        return;
      }
      setMsg(`Saved: ${form.code} — ${form.programName || form.name}`);
      setForm(empty);
      setShowForm(false);
      await load();
    } catch {
      setErr("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardShell
      title="Programs"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <p className="text-sm text-slate-500 mb-4">
        Academic programs · {rows.length} rows
      </p>

      <div className="flex flex-wrap gap-3 mb-4">
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          <Plus size={16} /> Add Program
        </button>
        <button type="button" onClick={() => load()} className="btn-secondary text-sm inline-flex items-center gap-2">
          <RefreshCw size={14} /> Refresh
        </button>
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            className="input pl-10"
            placeholder="Search dept / program…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </div>

      {(msg || err) && (
        <p className={`mb-3 text-sm ${err ? "text-red-500" : "text-emerald-600"}`}>
          {err || msg}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mb-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 grid sm:grid-cols-2 gap-4 max-w-3xl"
        >
          <div>
            <label className="text-xs font-medium mb-1 block">Dept code</label>
            <input
              className="input"
              placeholder="CSE"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block">Department name</label>
            <input
              className="input"
              placeholder="Computer Science & Engineering"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-medium mb-1 block">Program name</label>
            <input
              className="input"
              placeholder="B.Sc. in CSE"
              value={form.programName}
              onChange={(e) => setForm({ ...form, programName: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block">Duration</label>
            <input
              className="input"
              placeholder="4 years"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block">Seats</label>
            <input
              className="input"
              type="number"
              min={1}
              value={form.seats}
              onChange={(e) => setForm({ ...form, seats: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" disabled={saving} className="btn-primary text-sm">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save to database"}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary text-sm">
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Program</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Seats</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-slate-500">
                    No programs. Run: node scripts/seed-programs.mjs
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.programId} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-mono text-indigo-500">{r.deptCode}</td>
                    <td className="px-4 py-3 font-medium">{r.deptName}</td>
                    <td className="px-4 py-3">{r.programName}</td>
                    <td className="px-4 py-3 text-slate-500">{r.duration}</td>
                    <td className="px-4 py-3">{r.seats}</td>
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