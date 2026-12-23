

// // //D:\university-management-system-frontend\src\app\dashboard\department\page.tsx
// // "use client";

// // import Link from "next/link";
// // import { DashboardShell } from "@/components/layout/DashboardShell";
// // import {
// //   BookOpen,
// //   ClipboardList,
// //   Users,
// //   GraduationCap,
// //   Building2,
// //   FileText,
// //   Bell,
// //   UserCircle,
// //   TrendingUp,
// //   Clock,
// // } from "lucide-react";

// // const deptNav = [
// //   { href: "/dashboard/department", label: "Overview", icon: <TrendingUp size={15} /> },
// //   { href: "/dashboard/department/courses", label: "Courses", icon: <BookOpen size={15} /> },
// //   { href: "/dashboard/department/faculty", label: "Faculty", icon: <Users size={15} /> },
// //   { href: "/dashboard/department/students", label: "Students", icon: <GraduationCap size={15} /> },
// //   { href: "/dashboard/department/sections", label: "Sections", icon: <Building2 size={15} /> },
// //   { href: "/dashboard/department/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
// //   { href: "/dashboard/department/results", label: "Results", icon: <FileText size={15} /> },
// //   { href: "/dashboard/department/notices", label: "Notices", icon: <Bell size={15} /> },
// //   { href: "/dashboard/department/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // ];

// // const stats = [
// //   { label: "Courses", value: "24", sub: "Active this semester", icon: BookOpen, color: "text-indigo-500" },
// //   { label: "Faculty", value: "18", sub: "Instructors", icon: Users, color: "text-emerald-500" },
// //   { label: "Students", value: "640", sub: "In department", icon: GraduationCap, color: "text-purple-500" },
// //   { label: "Sections", value: "36", sub: "Running", icon: Building2, color: "text-amber-500" },
// // ];

// // const pending = [
// //   { title: "Approve new elective CSE-450", type: "Course" },
// //   { title: "Section capacity — CSE-310 B", type: "Section" },
// //   { title: "Publish midterm grades window", type: "Results" },
// // ];

// // export default function DepartmentDashboardPage() {
// //   return (
// //     <DashboardShell
// //       title="Department Overview"
// //       nav={deptNav}
// //       allowedRoles={["DEPARTMENT_ADMIN"]}
// //     >
// //       <div className="mb-2 text-sm text-slate-500">
// //         Department: <span className="font-semibold text-indigo-500">CSE</span>
// //       </div>

// //       <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
// //         {stats.map((s) => (
// //           <div
// //             key={s.label}
// //             className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
// //           >
// //             <div className="flex items-start justify-between">
// //               <div>
// //                 <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
// //                   {s.label}
// //                 </p>
// //                 <p className="mt-2 text-2xl font-bold tracking-tight">{s.value}</p>
// //                 <p className="mt-1 text-xs text-slate-500">{s.sub}</p>
// //               </div>
// //               <div
// //                 className={`h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center ${s.color}`}
// //               >
// //                 <s.icon size={18} />
// //               </div>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       <div className="grid lg:grid-cols-3 gap-6">
// //         <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
// //           <h2 className="text-sm font-semibold mb-4">Quick actions</h2>
// //           <div className="grid sm:grid-cols-2 gap-3">
// //             <Link
// //               href="/dashboard/department/courses"
// //               className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors"
// //             >
// //               <BookOpen className="h-5 w-5 text-indigo-500" />
// //               <div>
// //                 <p className="text-sm font-medium">Manage courses</p>
// //                 <p className="text-xs text-slate-500">Add / edit offerings</p>
// //               </div>
// //             </Link>
// //             <Link
// //               href="/dashboard/department/sections"
// //               className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors"
// //             >
// //               <Building2 className="h-5 w-5 text-amber-500" />
// //               <div>
// //                 <p className="text-sm font-medium">Sections</p>
// //                 <p className="text-xs text-slate-500">Assign rooms & faculty</p>
// //               </div>
// //             </Link>
// //             <Link
// //               href="/dashboard/department/enrollment"
// //               className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors"
// //             >
// //               <ClipboardList className="h-5 w-5 text-emerald-500" />
// //               <div>
// //                 <p className="text-sm font-medium">Enrollment</p>
// //                 <p className="text-xs text-slate-500">Monitor registrations</p>
// //               </div>
// //             </Link>
// //             <Link
// //               href="/dashboard/department/results"
// //               className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors"
// //             >
// //               <FileText className="h-5 w-5 text-purple-500" />
// //               <div>
// //                 <p className="text-sm font-medium">Results</p>
// //                 <p className="text-xs text-slate-500">Review published grades</p>
// //               </div>
// //             </Link>
// //           </div>
// //         </div>

// //         <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
// //           <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
// //             <Clock size={16} className="text-slate-400" />
// //             Pending items
// //           </h2>
// //           <ul className="space-y-3">
// //             {pending.map((p) => (
// //               <li
// //                 key={p.title}
// //                 className="rounded-xl bg-slate-50 dark:bg-white/[0.03] px-3 py-2.5"
// //               >
// //                 <p className="text-sm font-medium">{p.title}</p>
// //                 <p className="text-[10px] uppercase tracking-wide text-indigo-500 font-semibold mt-0.5">
// //                   {p.type}
// //                 </p>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>
// //       </div>
// //     </DashboardShell>
// //   );
// // }


// "use client";

// import { useEffect, useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { useAuthStore } from "@/store/authStore";
// import {
//   TrendingUp,
//   Users,
//   GraduationCap,
//   BookOpen,
//   Building2,
//   Library,
//   ClipboardList,
//   FileText,
//   Wallet,
//   Bell,
//   Mail,
//   Settings,
//   UserCircle,
//   Loader2,
//   Plus,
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

// type Plan = {
//   id: string;
//   code?: string | null;
//   name: string;
//   price: string;
//   period: string;
//   head: string;
//   features: string[];
//   highlight?: boolean;
// };

// const empty = {
//   code: "",
//   name: "",
//   price: "",
//   period: "per semester",
//   head: "",
//   features: "",
//   highlight: false,
// };

// export default function AdminDepartmentsPage() {
//   const { accessToken } = useAuthStore();
//   const [rows, setRows] = useState<Plan[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [form, setForm] = useState(empty);
//   const [saving, setSaving] = useState(false);
//   const [msg, setMsg] = useState("");
//   const [err, setErr] = useState("");

//   async function load() {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/v1/plans", { cache: "no-store" });
//       const json = await res.json();
//       setRows(
//         (json.data || []).map((p: any) => ({
//           ...p,
//           features: Array.isArray(p.features) ? p.features : [],
//         }))
//       );
//     } catch {
//       setRows([]);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     load();
//   }, []);

//   async function handleAdd(e: React.FormEvent) {
//     e.preventDefault();
//     setErr("");
//     setMsg("");
//     setSaving(true);
//     try {
//       const res = await fetch("/api/v1/plans", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
//         },
//         body: JSON.stringify({
//           code: form.code || null,
//           name: form.name,
//           price: form.price,
//           period: form.period,
//           head: form.head,
//           features: form.features,
//           highlight: form.highlight,
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         setErr(json.message || "Failed");
//         return;
//       }
//       setMsg(`Added: ${json.data.name}`);
//       setForm(empty);
//       setShowForm(false);
//       await load();
//     } catch {
//       setErr("Network error");
//     } finally {
//       setSaving(false);
//     }
//   }

//   return (
//     <DashboardShell
//       title="Departments"
//       nav={adminNav}
//       allowedRoles={["ADMIN", "SUPER_ADMIN"]}
//     >
//       <div className="flex flex-wrap gap-3 mb-4">
//         <button
//           type="button"
//           onClick={() => setShowForm((v) => !v)}
//           className="btn-primary inline-flex items-center gap-2 text-sm"
//         >
//           <Plus size={16} />
//           Add Department
//         </button>
//       </div>

//       {(msg || err) && (
//         <p className={`mb-3 text-sm ${err ? "text-red-500" : "text-emerald-600"}`}>
//           {err || msg}
//         </p>
//       )}

//       {showForm && (
//         <form
//           onSubmit={handleAdd}
//           className="mb-6 rounded-2xl border border-slate-200 dark:border-white/10 p-5 grid sm:grid-cols-2 gap-4 max-w-3xl bg-white dark:bg-white/[0.03]"
//         >
//           <div>
//             <label className="text-xs font-medium mb-1 block">Code</label>
//             <input
//               className="input"
//               placeholder="CSE"
//               value={form.code}
//               onChange={(e) => setForm({ ...form, code: e.target.value })}
//             />
//           </div>
//           <div>
//             <label className="text-xs font-medium mb-1 block">Head</label>
//             <input
//               className="input"
//               placeholder="Dr. Abdullah Al Mamun"
//               value={form.head}
//               onChange={(e) => setForm({ ...form, head: e.target.value })}
//               required
//             />
//           </div>
//           <div className="sm:col-span-2">
//             <label className="text-xs font-medium mb-1 block">Name</label>
//             <input
//               className="input"
//               placeholder='Undergraduate (General)'
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//               required
//             />
//           </div>
//           <div>
//             <label className="text-xs font-medium mb-1 block">Fees / Price</label>
//             <input
//               className="input"
//               placeholder="৳45,000"
//               value={form.price}
//               onChange={(e) => setForm({ ...form, price: e.target.value })}
//               required
//             />
//           </div>
//           <div>
//             <label className="text-xs font-medium mb-1 block">Period</label>
//             <input
//               className="input"
//               placeholder="per semester"
//               value={form.period}
//               onChange={(e) => setForm({ ...form, period: e.target.value })}
//               required
//             />
//           </div>
//           <div className="sm:col-span-2">
//             <label className="text-xs font-medium mb-1 block">
//               Features (one per line)
//             </label>
//             <textarea
//               className="input min-h-[100px]"
//               placeholder={"Full course load\nLibrary access\nStudent portal"}
//               value={form.features}
//               onChange={(e) => setForm({ ...form, features: e.target.value })}
//             />
//           </div>
//           <label className="flex items-center gap-2 text-sm sm:col-span-2">
//             <input
//               type="checkbox"
//               checked={form.highlight}
//               onChange={(e) =>
//                 setForm({ ...form, highlight: e.target.checked })
//               }
//             />
//             Highlight (Most popular)
//           </label>
//           <div className="sm:col-span-2 flex gap-2">
//             <button type="submit" disabled={saving} className="btn-primary text-sm">
//               {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save to database"}
//             </button>
//             <button
//               type="button"
//               onClick={() => setShowForm(false)}
//               className="btn-secondary text-sm"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       )}

//       {loading ? (
//         <div className="py-16 flex justify-center">
//           <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
//         </div>
//       ) : (
//         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
//           <table className="w-full text-sm min-w-[800px]">
//             <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
//               <tr>
//                 <th className="px-4 py-3">Code</th>
//                 <th className="px-4 py-3">Name</th>
//                 <th className="px-4 py-3">Head</th>
//                 <th className="px-4 py-3">Fees</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//               {rows.length === 0 ? (
//                 <tr>
//                   <td colSpan={4} className="px-4 py-12 text-center text-slate-500">
//                     No plans. Run: node scripts/seed-plans.mjs
//                   </td>
//                 </tr>
//               ) : (
//                 rows.map((r) => (
//                   <tr key={r.id}>
//                     <td className="px-4 py-3 font-mono text-indigo-500">
//                       {r.code || "—"}
//                     </td>
//                     <td className="px-4 py-3 font-medium">{r.name}</td>
//                     <td className="px-4 py-3">{r.head}</td>
//                     <td className="px-4 py-3">
//                       <span className="font-semibold">{r.price}</span>
//                       <span className="text-xs text-slate-500 ml-1">
//                         {r.period}
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </DashboardShell>
//   );
// }

//D:\university-management-system-frontend\src\app\dashboard\department\page.tsx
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
  { href: "/dashboard/department", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/department/users", label: "All Users", icon: <Users size={15} /> },
  { href: "/dashboard/department/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/department/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
  { href: "/dashboard/department/departments", label: "Departments", icon: <Building2 size={15} /> },
  { href: "/dashboard/department/courses", label: "Courses", icon: <Library size={15} /> },
  { href: "/dashboard/department/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/department/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/department/payments", label: "Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/department/notices", label: "Notices", icon: <Bell size={15} /> },
  // { href: "/dashboard/admin/information", label: "Contact Msgs Information ", icon: <Mail size={15} /> },
  { href: "/dashboard/department/settings", label: "Settings", icon: <Settings size={15} /> },
  { href: "/dashboard/department/profile", label: "Profile", icon: <UserCircle size={15} /> },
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

const empty = {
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
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/plans", { cache: "no-store" });
      const json = await res.json();
      setRows(
        (json.data || []).map((p: any) => ({
          ...p,
          features: Array.isArray(p.features) ? p.features : [],
        }))
      );
    } catch {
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
          code: form.code || null,
          name: form.name,
          price: form.price,
          period: form.period,
          head: form.head,
          features: form.features,
          highlight: form.highlight,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErr(json.message || "Failed");
        return;
      }
      setMsg(`Added: ${json.data.name}`);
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
      title="Departments"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <div className="flex flex-wrap gap-3 mb-4">
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          <Plus size={16} />
          Add Department
        </button>
      </div>

      {(msg || err) && (
        <p className={`mb-3 text-sm ${err ? "text-red-500" : "text-emerald-600"}`}>
          {err || msg}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="mb-6 rounded-2xl border border-slate-200 dark:border-white/10 p-5 grid sm:grid-cols-2 gap-4 max-w-3xl bg-white dark:bg-white/[0.03]"
        >
          <div>
            <label className="text-xs font-medium mb-1 block">Code</label>
            <input
              className="input"
              placeholder="CSE"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block">Head</label>
            <input
              className="input"
              placeholder="Dr. Abdullah Al Mamun"
              value={form.head}
              onChange={(e) => setForm({ ...form, head: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-medium mb-1 block">Name</label>
            <input
              className="input"
              placeholder='Undergraduate (General)'
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block">Fees / Price</label>
            <input
              className="input"
              placeholder="৳45,000"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block">Period</label>
            <input
              className="input"
              placeholder="per semester"
              value={form.period}
              onChange={(e) => setForm({ ...form, period: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-medium mb-1 block">
              Features (one per line)
            </label>
            <textarea
              className="input min-h-[100px]"
              placeholder={"Full course load\nLibrary access\nStudent portal"}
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
            Highlight (Most popular)
          </label>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" disabled={saving} className="btn-primary text-sm">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save to database"}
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
          <table className="w-full text-sm min-w-[800px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Head</th>
                <th className="px-4 py-3">Fees</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center text-slate-500">
                    No plans. Run: node scripts/seed-plans.mjs
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3 font-mono text-indigo-500">
                      {r.code || "—"}
                    </td>
                    <td className="px-4 py-3 font-medium">{r.name}</td>
                    <td className="px-4 py-3">{r.head}</td>
                    <td className="px-4 py-3">
                      <span className="font-semibold">{r.price}</span>
                      <span className="text-xs text-slate-500 ml-1">
                        {r.period}
                      </span>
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