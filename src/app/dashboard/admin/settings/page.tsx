// //D:\university-management-system-frontend\src\app\dashboard\admin\settings\page.tsx (extra admin feature)
// "use client";

// import { useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import {
//   TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
//   ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle, Save,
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

// export default function AdminSettingsPage() {
//   const [form, setForm] = useState({
//     universityName: "UniPortal University",
//     semester: "Spring 2026",
//     registrationOpen: true,
//     maintenance: false,
//   });
//   const [saved, setSaved] = useState(false);

//   function onSave(e: React.FormEvent) {
//     e.preventDefault();
//     setSaved(true);
//     setTimeout(() => setSaved(false), 2000);
//   }

//   return (
//     <DashboardShell title="System Settings" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
//       <form onSubmit={onSave} className="max-w-lg space-y-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
//         <div>
//           <label className="block text-sm font-medium mb-1.5">University name</label>
//           <input
//             className="input"
//             value={form.universityName}
//             onChange={(e) => setForm({ ...form, universityName: e.target.value })}
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-1.5">Current semester</label>
//           <input
//             className="input"
//             value={form.semester}
//             onChange={(e) => setForm({ ...form, semester: e.target.value })}
//           />
//         </div>
//         <label className="flex items-center gap-3 text-sm">
//           <input
//             type="checkbox"
//             checked={form.registrationOpen}
//             onChange={(e) => setForm({ ...form, registrationOpen: e.target.checked })}
//             className="h-4 w-4 rounded border-slate-300"
//           />
//           Course registration open
//         </label>
//         <label className="flex items-center gap-3 text-sm">
//           <input
//             type="checkbox"
//             checked={form.maintenance}
//             onChange={(e) => setForm({ ...form, maintenance: e.target.checked })}
//             className="h-4 w-4 rounded border-slate-300"
//           />
//           Maintenance mode (block student writes)
//         </label>
//         <button type="submit" className="btn-primary inline-flex items-center gap-2">
//           <Save size={16} /> Save settings
//         </button>
//         {saved && <p className="text-sm text-emerald-600">Saved (UI only — wire to API later).</p>}

//           {/* ◆ Add course 
// ◆Add Department 
// ◆Enrollment Information 
// ◆All user ; Students ; Instructor information 
// ◆Result ; Payment history ; Notice
//  ◆Show this in a switched Card */}


//       </form>
//     </DashboardShell>
//   );
// }

//D:\university-management-system-frontend\src\app\dashboard\admin\settings\page.tsx

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
  ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle,
  Save, PlusCircle, CreditCard, ArrowUpRight, ShieldCheck,
  SlidersHorizontal, Globe, CalendarDays, Wrench, CheckCircle2,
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

const managementCards = [
  {
    title: "Add Course",
    description: "Create courses, manage credits and course information.",
    href: "/dashboard/admin/courses",
    icon: PlusCircle,
    color: "indigo",
    action: "Manage Courses",
  },
  {
    title: "Add Department",
    description: "Create departments and manage academic departments.",
    href: "/dashboard/admin/departments",
    icon: Building2,
    color: "violet",
    action: "Manage Departments",
  },
  {
    title: "Enrollment Information",
    description: "View student enrollment and registration information.",
    href: "/dashboard/admin/enrollment",
    icon: ClipboardList,
    color: "blue",
    action: "View Enrollment",
  },
  {
    title: "All Users",
    description: "Manage all registered users and account information.",
    href: "/dashboard/admin/users",
    icon: Users,
    color: "cyan",
    action: "Manage Users",
  },
  {
    title: "Students Information",
    description: "View student profiles and academic information.",
    href: "/dashboard/admin/students",
    icon: GraduationCap,
    color: "emerald",
    action: "View Students",
  },
  {
    title: "Instructor Information",
    description: "Manage instructor profiles and academic details.",
    href: "/dashboard/admin/instructors",
    icon: BookOpen,
    color: "orange",
    action: "View Instructors",
  },
  {
    title: "Results Management",
    description: "Manage examination results and academic records.",
    href: "/dashboard/admin/results",
    icon: FileText,
    color: "pink",
    action: "Manage Results",
  },
  {
    title: "Payment History",
    description: "Review student payments and transaction history.",
    href: "/dashboard/admin/payments",
    icon: CreditCard,
    color: "green",
    action: "View Payments",
  },
  {
    title: "Notice Management",
    description: "Publish and manage university announcements.",
    href: "/dashboard/admin/notices",
    icon: Bell,
    color: "rose",
    action: "Manage Notices",
  },
];

const colorStyles: Record<string, string> = {
  indigo: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
  violet: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
  blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
  cyan: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400",
  emerald: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
  orange: "bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400",
  pink: "bg-pink-100 text-pink-600 dark:bg-pink-500/15 dark:text-pink-400",
  green: "bg-green-100 text-green-600 dark:bg-green-500/15 dark:text-green-400",
  rose: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400",
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    universityName: "UniPortal University",
    semester: "Spring 2026",
    registrationOpen: true,
    maintenance: false,
  });

  const [saved, setSaved] = useState(false);

  function onSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <DashboardShell
      title="System Settings"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <div className="space-y-8 pb-10">

        {/* HEADER */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-600 p-7 sm:p-9 text-white shadow-xl shadow-indigo-500/10">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute right-40 -bottom-28 h-52 w-52 rounded-full bg-purple-300/20 blur-2xl" />

          <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm text-indigo-100">
                <Settings size={16} />
                Administration / Settings
              </div>

              <h1 className="text-2xl font-bold sm:text-3xl">
                Admin Control Center
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">
                Manage your university system, academic settings, users,
                payments and institutional information from one place.
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-md">
              <SlidersHorizontal size={32} />
            </div>
          </div>
        </div>

        {/* MANAGEMENT CARDS */}
        <section>
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                University Management
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Select a module to manage your university operations.
              </p>
            </div>

            <span className="w-fit rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              {managementCards.length} Management Modules
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {managementCards.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-500/40"
                >
                  <div className="flex items-start justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorStyles[item.color]}`}>
                      <Icon size={23} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                    />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-slate-800 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 min-h-[42px] text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/10">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {item.action}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/10 dark:text-indigo-400">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* SYSTEM CONFIGURATION */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              System Configuration
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Configure your university's general system preferences.
            </p>
          </div>

          <form
            onSubmit={onSave}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-white/10 dark:bg-white/[0.03]"
          >
            <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-white/10">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Globe size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  General Information
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  University identity and academic session.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  University Name
                </label>
                <input
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  value={form.universityName}
                  onChange={(e) =>
                    setForm({ ...form, universityName: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Current Semester
                </label>
                <input
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  value={form.semester}
                  onChange={(e) =>
                    setForm({ ...form, semester: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="mb-6 mt-8 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-white/10">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  System Controls
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Control registration and maintenance preferences.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* REGISTRATION SWITCH */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10">
                    <CalendarDays size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      Course Registration
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Allow students to register for courses.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={form.registrationOpen}
                  onClick={() =>
                    setForm({
                      ...form,
                      registrationOpen: !form.registrationOpen,
                    })
                  }
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    form.registrationOpen ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-600"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                      form.registrationOpen ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              {/* MAINTENANCE SWITCH */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-orange-500/10">
                    <Wrench size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      Maintenance Mode
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Enable maintenance mode for the system.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={form.maintenance}
                  onClick={() =>
                    setForm({
                      ...form,
                      maintenance: !form.maintenance,
                    })
                  }
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    form.maintenance ? "bg-orange-500" : "bg-slate-300 dark:bg-slate-600"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                      form.maintenance ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* SAVE BUTTON */}
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6 dark:border-white/10">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Save size={17} />
                Save Settings
              </button>

              {saved && (
                <p className="flex items-center gap-2 text-sm font-medium text-emerald-600">
                  <CheckCircle2 size={17} />
                  Settings saved successfully (UI only).
                </p>
              )}
            </div>
          </form>
        </section>

        {/* FOOTER */}
        <div className="flex flex-col justify-between gap-2 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 sm:flex-row sm:items-center dark:border-indigo-500/20 dark:bg-indigo-500/5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-indigo-600 dark:text-indigo-400" size={23} />
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-white">
                Administrator Control
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage your university through the admin dashboard.
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            UniPortal Administration
          </span>
        </div>

      </div>
    </DashboardShell>
  );
}
