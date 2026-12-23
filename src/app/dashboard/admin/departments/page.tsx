// //D:\university-management-system-frontend\src\app\dashboard\admin\departments\page.tsx
// "use client";

// import { DashboardShell } from "@/components/layout/DashboardShell";
// import {
//   TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
//   ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle,
// } from "lucide-react";

// const adminNav = [
//   { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
//   { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
//   { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
//   { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
//   { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
//   { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
//   { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
//   { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
//   { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
//   { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
//   { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
// ];

// const depts = [
//   { code: "CSE", name: "Computer Science & Engineering", head: "Dr. Rahman", students: 640 },
//   { code: "EEE", name: "Electrical & Electronic Engineering", head: "Dr. Sultana", students: 420 },
//   { code: "BBA", name: "Business Administration", head: "Prof. Alam", students: 510 },
//   { code: "ENG", name: "English", head: "Ms. Nabila", students: 180 },
// ];

// export default function AdminDepartmentsPage() {
//   return (
//     <DashboardShell title="Departments" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
//       <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
//             <tr>
//               <th className="px-4 py-3">Code</th>
//               <th className="px-4 py-3">Name</th>
//               <th className="px-4 py-3">Head</th>
//               <th className="px-4 py-3">Students</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//             {depts.map((d) => (
//               <tr key={d.code}>
//                 <td className="px-4 py-3 font-mono text-indigo-500">{d.code}</td>
//                 <td className="px-4 py-3 font-medium">{d.name}</td>
//                 <td className="px-4 py-3">{d.head}</td>
//                 <td className="px-4 py-3">{d.students}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </DashboardShell>
//   );
// }

//D:\university-management-system-frontend\src\app\dashboard\admin\departments\page.tsx
"use client";

import { useEffect, useState } from "react";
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

type Plan = {
  id: string;
  code?: string | null;
  name: string;
  price: string;
  period: string;
  head: string;
  features: string[];
  highlight?: boolean;
};

const emptyForm = {
  code: "",
  name: "",
  price: "",
  period: "per semester",
  head: "",
  features: "",
  highlight: false,
};

export default function AdminDepartmentsPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function load() {
    setLoading(true);
    setErr("");
    try {
      const res = await fetch("/api/v1/plans", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        setErr(json.message || "Failed to load plans");
        setRows([]);
        return;
      }
      setRows(
        (json.data || []).map((p: any) => ({
          ...p,
          features: Array.isArray(p.features) ? p.features : [],
        }))
      );
    } catch {
      setErr("Network error loading plans");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setMsg("");
    setSaving(true);
    try {
      const res = await fetch("/api/v1/plans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({
          code: form.code.trim() || null,
          name: form.name.trim(),
          price: form.price.trim(),
          period: form.period.trim() || "per semester",
          head: form.head.trim(),
          features: form.features,
          highlight: form.highlight,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErr(json.message || "Failed to save");
        return;
      }
      setMsg(`Saved: ${json.data?.name || form.name}`);
      setForm(emptyForm);
      setShowForm(false);
      await load();
    } catch {
      setErr("Network error while saving");
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardShell
      title="Departments"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <p className="text-sm text-slate-500 mb-4">
        Tuition plans from database (same data as Pricing page) · {rows.length}{" "}
        total
      </p>

      <div className="flex flex-wrap gap-3 mb-4">
        <button
          type="button"
          onClick={() => {
            setShowForm((v) => !v);
            setErr("");
            setMsg("");
          }}
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          <Plus size={16} />
          Add Department
        </button>
        <button
          type="button"
          onClick={() => load()}
          className="btn-secondary text-sm"
        >
          Refresh
        </button>
      </div>

      {(msg || err) && (
        <p
          className={`mb-3 text-sm ${
            err ? "text-red-500" : "text-emerald-600"
          }`}
        >
          {err || msg}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mb-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 grid sm:grid-cols-2 gap-4 max-w-3xl"
        >
          <div>
            <label className="block text-xs font-medium mb-1">Code</label>
            <input
              className="input"
              placeholder="CSE"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Head</label>
            <input
              className="input"
              placeholder="Dr. Abdullah Al Mamun"
              value={form.head}
              onChange={(e) => setForm({ ...form, head: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium mb-1">Name</label>
            <input
              className="input"
              placeholder="Undergraduate (General)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Fees / Price</label>
            <input
              className="input"
              placeholder="৳45,000"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Period</label>
            <input
              className="input"
              placeholder="per semester"
              value={form.period}
              onChange={(e) => setForm({ ...form, period: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium mb-1">
              Features (one per line)
            </label>
            <textarea
              className="input min-h-[110px]"
              placeholder={
                "Full course load\nLibrary access\nStudent portal\nExam & results\nStripe / bKash payment"
              }
              value={form.features}
              onChange={(e) => setForm({ ...form, features: e.target.value })}
            />
          </div>
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input
              type="checkbox"
              checked={form.highlight}
              onChange={(e) =>
                setForm({ ...form, highlight: e.target.checked })
              }
            />
            Highlight (Most popular on pricing page)
          </label>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" disabled={saving} className="btn-primary text-sm">
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Save to database"
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-secondary text-sm"
            >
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
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Head</th>
                <th className="px-4 py-3">Fees</th>
                <th className="px-4 py-3">Features</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-slate-500"
                  >
                    No plans found. Pricing page works? Check{" "}
                    <code className="text-xs">GET /api/v1/plans</code>
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr
                    key={r.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] align-top"
                  >
                    <td className="px-4 py-3 font-mono text-indigo-500 whitespace-nowrap">
                      {r.code || "—"}
                    </td>
                    <td className="px-4 py-3 font-medium max-w-[220px]">
                      {r.name}
                      {r.highlight && (
                        <span className="ml-2 text-[10px] uppercase text-indigo-500 font-semibold">
                          Popular
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">{r.head}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="font-semibold">{r.price}</span>
                      <span className="block text-[11px] text-slate-500">
                        {r.period}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <ul className="text-[11px] text-slate-500 space-y-0.5 max-w-xs">
                        {(r.features || []).slice(0, 4).map((f) => (
                          <li key={f}>• {f}</li>
                        ))}
                        {(r.features || []).length > 4 && (
                          <li className="text-slate-400">
                            +{(r.features || []).length - 4} more
                          </li>
                        )}
                      </ul>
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