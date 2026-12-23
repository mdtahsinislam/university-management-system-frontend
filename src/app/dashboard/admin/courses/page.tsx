
// // //D:\university-management-system-frontend\src\app\dashboard\admin\courses\page.tsx
// // "use client";

// // import { DashboardShell } from "@/components/layout/DashboardShell";
// // import {
// //   TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
// //   ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle,
// // } from "lucide-react";

// // const adminNav = [
// //   { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
// //   { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
// //   { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
// //   { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
// //   { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
// //   { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
// //   { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
// //   { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
// //   { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
// //   { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
// //   { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
// //   { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
// //   { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // ];

// // const courses = [
// //   { code: "CSE-310", title: "Database Systems", dept: "CSE", credit: 3 },
// //   { code: "CSE-320", title: "Software Engineering", dept: "CSE", credit: 3 },
// //   { code: "EEE-210", title: "Circuit Theory", dept: "EEE", credit: 3 },
// //   { code: "BBA-101", title: "Principles of Management", dept: "BBA", credit: 3 },
// // ];

// // export default function AdminCoursesPage() {
// //   return (
// //     <DashboardShell title="Courses" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
// //       <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
// //         <table className="w-full text-sm">
// //           <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
// //             <tr>
// //               <th className="px-4 py-3">Code</th>
// //               <th className="px-4 py-3">Title</th>
// //               <th className="px-4 py-3">Dept</th>
// //               <th className="px-4 py-3">Credit</th>
// //             </tr>
// //           </thead>
// //           <tbody className="divide-y divide-slate-100 dark:divide-white/5">
// //             {courses.map((c) => (
// //               <tr key={c.code}>
// //                 <td className="px-4 py-3 font-mono text-indigo-500">{c.code}</td>
// //                 <td className="px-4 py-3 font-medium">{c.title}</td>
// //                 <td className="px-4 py-3">{c.dept}</td>
// //                 <td className="px-4 py-3">{c.credit}</td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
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
//   Database,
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

// type Course = {
//   id: string;
//   code: string;
//   title: string;
//   credits: number;
//   seats: number;
//   department: string;
// };

// const emptyForm = {
//   code: "",
//   title: "",
//   credits: "3",
//   seats: "40",
//   department: "CSE",
// };

// export default function AdminCoursesPage() {
//   const { accessToken } = useAuthStore();
//   const [courses, setCourses] = useState<Course[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [seeding, setSeeding] = useState(false);
//   const [showForm, setShowForm] = useState(false);
//   const [form, setForm] = useState(emptyForm);
//   const [msg, setMsg] = useState("");
//   const [err, setErr] = useState("");

//   async function load() {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/v1/courses", { cache: "no-store" });
//       const json = await res.json();
//       setCourses(json.data || []);
//     } catch {
//       setCourses([]);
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
//       const res = await fetch("/api/v1/courses", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
//         },
//         body: JSON.stringify({
//           code: form.code,
//           title: form.title,
//           department: form.department,
//           credits: Number(form.credits),
//           seats: Number(form.seats),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         setErr(json.message || "Failed to add course");
//         return;
//       }
//       setMsg(`Added ${json.data.code}`);
//       setForm(emptyForm);
//       setShowForm(false);
//       await load();
//     } catch {
//       setErr("Network error");
//     } finally {
//       setSaving(false);
//     }
//   }

//   async function seedSample() {
//     setSeeding(true);
//     setErr("");
//     setMsg("");
//     try {
//       const res = await fetch("/api/v1/courses/seed", {
//         method: "POST",
//         headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         setErr(json.message || "Seed failed");
//         return;
//       }
//       setMsg(json.message);
//       await load();
//     } catch {
//       setErr("Network error");
//     } finally {
//       setSeeding(false);
//     }
//   }

//   return (
//     <DashboardShell
//       title="Courses"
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
//           Add Course
//         </button>
//         <button
//           type="button"
//           onClick={seedSample}
//           disabled={seeding}
//           className="btn-secondary inline-flex items-center gap-2 text-sm"
//         >
//           {seeding ? (
//             <Loader2 size={16} className="animate-spin" />
//           ) : (
//             <Database size={16} />
//           )}
//           Seed sample courses
//         </button>
//       </div>

//       {(msg || err) && (
//         <p
//           className={`mb-3 text-sm ${
//             err ? "text-red-500" : "text-emerald-600"
//           }`}
//         >
//           {err || msg}
//         </p>
//       )}

//       {showForm && (
//         <form
//           onSubmit={handleAdd}
//           className="mb-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 grid sm:grid-cols-2 gap-4 max-w-2xl"
//         >
//           <div>
//             <label className="block text-xs font-medium mb-1">Code</label>
//             <input
//               className="input"
//               placeholder="CSE-1101"
//               value={form.code}
//               onChange={(e) => setForm({ ...form, code: e.target.value })}
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-medium mb-1">Department</label>
//             <input
//               className="input"
//               placeholder="CSE"
//               value={form.department}
//               onChange={(e) => setForm({ ...form, department: e.target.value })}
//               required
//             />
//           </div>
//           <div className="sm:col-span-2">
//             <label className="block text-xs font-medium mb-1">Title</label>
//             <input
//               className="input"
//               placeholder="Introduction to Programming"
//               value={form.title}
//               onChange={(e) => setForm({ ...form, title: e.target.value })}
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-medium mb-1">Credits</label>
//             <input
//               type="number"
//               min={1}
//               className="input"
//               value={form.credits}
//               onChange={(e) => setForm({ ...form, credits: e.target.value })}
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-medium mb-1">Seats</label>
//             <input
//               type="number"
//               min={1}
//               className="input"
//               value={form.seats}
//               onChange={(e) => setForm({ ...form, seats: e.target.value })}
//               required
//             />
//           </div>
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
//           <table className="w-full text-sm min-w-[700px]">
//             <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
//               <tr>
//                 <th className="px-4 py-3">Code</th>
//                 <th className="px-4 py-3">Title</th>
//                 <th className="px-4 py-3">Dept</th>
//                 <th className="px-4 py-3">Credits</th>
//                 <th className="px-4 py-3">Seats</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//               {courses.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="px-4 py-12 text-center text-slate-500">
//                     No courses in database. Click &quot;Seed sample courses&quot; or Add Course.
//                   </td>
//                 </tr>
//               ) : (
//                 courses.map((c) => (
//                   <tr key={c.id}>
//                     <td className="px-4 py-3 font-mono text-indigo-500">{c.code}</td>
//                     <td className="px-4 py-3 font-medium">{c.title}</td>
//                     <td className="px-4 py-3">{c.department}</td>
//                     <td className="px-4 py-3">{c.credits}</td>
//                     <td className="px-4 py-3">{c.seats}</td>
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



//D:\university-management-system-frontend\src\app\dashboard\admin\courses\page.tsx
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
  Database,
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

type Course = {
  id: string;
  code: string;
  title: string;
  credits: number;
  seats: number;
  department: string;
};

const emptyForm = {
  code: "",
  title: "",
  credits: "3",
  seats: "40",
  department: "CSE",
};

export default function AdminCoursesPage() {
  const { accessToken } = useAuthStore();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/courses", { cache: "no-store" });
      const json = await res.json();
      setCourses(json.data || []);
    } catch {
      setCourses([]);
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
      const res = await fetch("/api/v1/courses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({
          code: form.code,
          title: form.title,
          department: form.department,
          credits: Number(form.credits),
          seats: Number(form.seats),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErr(json.message || "Failed to add course");
        return;
      }
      setMsg(`Added ${json.data.code}`);
      setForm(emptyForm);
      setShowForm(false);
      await load();
    } catch {
      setErr("Network error");
    } finally {
      setSaving(false);
    }
  }

  async function seedSample() {
    setSeeding(true);
    setErr("");
    setMsg("");
    try {
      const res = await fetch("/api/v1/courses/seed", {
        method: "POST",
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
      });
      const json = await res.json();
      if (!res.ok) {
        setErr(json.message || "Seed failed");
        return;
      }
      setMsg(json.message);
      await load();
    } catch {
      setErr("Network error");
    } finally {
      setSeeding(false);
    }
  }

  return (
    <DashboardShell
      title="Courses"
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
          Add Course
        </button>
        {/* <button
          type="button"
          onClick={seedSample}
          disabled={seeding}
          className="btn-secondary inline-flex items-center gap-2 text-sm"
        >
          {seeding ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Database size={16} />
          )}
          Seed sample courses
        </button> */}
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
          className="mb-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 grid sm:grid-cols-2 gap-4 max-w-2xl"
        >
          <div>
            <label className="block text-xs font-medium mb-1">Code</label>
            <input
              className="input"
              placeholder="CSE-1101"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Department</label>
            <input
              className="input"
              placeholder="CSE"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium mb-1">Title</label>
            <input
              className="input"
              placeholder="Introduction to Programming"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Credits</label>
            <input
              type="number"
              min={1}
              className="input"
              value={form.credits}
              onChange={(e) => setForm({ ...form, credits: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Seats</label>
            <input
              type="number"
              min={1}
              className="input"
              value={form.seats}
              onChange={(e) => setForm({ ...form, seats: e.target.value })}
              required
            />
          </div>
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
          <table className="w-full text-sm min-w-[700px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Dept</th>
                <th className="px-4 py-3">Credits</th>
                <th className="px-4 py-3">Seats</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {courses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-slate-500">
                    No courses in database. Click &quot;Seed sample courses&quot; or Add Course.
                  </td>
                </tr>
              ) : (
                courses.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-3 font-mono text-indigo-500">{c.code}</td>
                    <td className="px-4 py-3 font-medium">{c.title}</td>
                    <td className="px-4 py-3">{c.department}</td>
                    <td className="px-4 py-3">{c.credits}</td>
                    <td className="px-4 py-3">{c.seats}</td>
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