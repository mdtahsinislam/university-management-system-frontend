

// // //D:\university-management-system-frontend\src\app\dashboard\super-admin\page.tsx
// // "use client";

// // import Link from "next/link";
// // import { DashboardShell } from "@/components/layout/DashboardShell";
// // import {
// //   TrendingUp,
// //   Users,
// //   GraduationCap,
// //   BookOpen,
// //   Building2,
// //   Library,
// //   ClipboardList,
// //   FileText,
// //   Wallet,
// //   Bell,
// //   Mail,
// //   UserCircle,
// //   Shield,
// //   Settings,
// //   Activity,
// //   AlertTriangle,
// //   Database,
// //   Crown,
// //   CreditCard,
// //   Smartphone,
// // } from "lucide-react";

// // const superNav = [
// //   { href: "/dashboard/super-admin", label: "Overview", icon: <TrendingUp size={15} /> },
// //   { href: "/dashboard/super-admin/users", label: "All Users", icon: <Users size={15} /> },
// //   { href: "/dashboard/super-admin/students", label: "Students", icon: <GraduationCap size={15} /> },
// //   { href: "/dashboard/super-admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
// //   { href: "/dashboard/super-admin/departments", label: "Departments", icon: <Building2 size={15} /> },
// //   { href: "/dashboard/super-admin/courses", label: "Courses", icon: <Library size={15} /> },
// //   { href: "/dashboard/super-admin/programs", label: "Programs", icon: <GraduationCap size={15} /> },
// //   { href: "/dashboard/super-admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
// //   { href: "/dashboard/super-admin/results", label: "Results", icon: <FileText size={15} /> },
// //   { href: "/dashboard/super-admin/payments", label: "Payments", icon: <Wallet size={15} /> },
// //   { href: "/dashboard/super-admin/notices", label: "Notices", icon: <Bell size={15} /> },
// //   { href: "/dashboard/super-admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
// //   { href: "/dashboard/super-admin/system", label: "System", icon: <Settings size={15} /> },
// //   { href: "/dashboard/super-admin/audit", label: "Audit Log", icon: <Activity size={15} /> },
// //   { href: "/dashboard/super-admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // ];

// // const kpis = [
// //   { label: "Total Users", value: "—", sub: "Live from DB", icon: Users, color: "text-indigo-500" },
// //   { label: "Admins", value: "—", sub: "ADMIN + SUPER", icon: Crown, color: "text-amber-500" },
// //   { label: "Payments", value: "—", sub: "All gateways", icon: Wallet, color: "text-emerald-500" },
// //   { label: "System", value: "OK", sub: "Production ready", icon: Shield, color: "text-sky-500" },
// // ];

// // const modules = [
// //   { href: "/dashboard/super-admin/users", title: "User & role control", desc: "Change any role including ADMIN", icon: Users },
// //   { href: "/dashboard/super-admin/enrollment", title: "Enrollment", desc: "Full academic enrollment", icon: ClipboardList },
// //   { href: "/dashboard/super-admin/result", title: "Results", desc: "All grades overview", icon: FileText },
// //   { href: "/dashboard/super-admin/payments", title: "Payment ledger", desc: "Stripe + bKash", icon: Wallet },
// //   { href: "/dashboard/super-admin/notices", title: "Global notices", desc: "Publish campus notices", icon: Bell },
// //   { href: "/dashboard/super-admin/contact", title: "Contact inbox", desc: "Public form messages", icon: Mail },
// //   { href: "/dashboard/super-admin/system", title: "System settings", desc: "Env flags, maintenance", icon: Settings },
// //   { href: "/dashboard/super-admin/audit", title: "Audit log", desc: "Sensitive actions trail", icon: Activity },
// // ];

// // export default function SuperAdminDashboardPage() {
// //   return (
// //     <DashboardShell
// //       title="Super Admin Control Center"
// //       nav={superNav}
// //       allowedRoles={["SUPER_ADMIN"]}
// //     >
// //       <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-500">
// //         <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide">
// //           <Crown size={12} /> Super Admin
// //         </span>
// //         Highest privilege · Can manage ADMIN accounts
// //       </div>

// //       <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
// //         {kpis.map((k) => (
// //           <div
// //             key={k.label}
// //             className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
// //           >
// //             <div className="flex items-start justify-between">
// //               <div>
// //                 <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
// //                   {k.label}
// //                 </p>
// //                 <p className="mt-2 text-2xl font-bold tracking-tight">{k.value}</p>
// //                 <p className="mt-1 text-xs text-slate-500">{k.sub}</p>
// //               </div>
// //               <div
// //                 className={`h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center ${k.color}`}
// //               >
// //                 <k.icon size={18} />
// //               </div>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       <h2 className="text-sm font-semibold mb-3">Modules</h2>
// //       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
// //         {modules.map((m) => (
// //           <Link
// //             key={m.href}
// //             href={m.href}
// //             className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4 hover:border-amber-500/40 hover:bg-amber-500/5 transition-colors"
// //           >
// //             <m.icon className="h-5 w-5 text-amber-500 mb-2" />
// //             <p className="text-sm font-medium">{m.title}</p>
// //             <p className="text-xs text-slate-500 mt-0.5">{m.desc}</p>
// //           </Link>
// //         ))}
// //       </div>

// //       <div className="grid sm:grid-cols-3 gap-4">
// //         <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex items-center gap-4">
// //           <CreditCard className="h-8 w-8 text-indigo-500" />
// //           <div>
// //             <p className="text-sm font-medium">Stripe gateway</p>
// //             <p className="text-xs text-slate-500">Card payments</p>
// //           </div>
// //         </div>
// //         {/* <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex items-center gap-4">
// //           <Smartphone className="h-8 w-8 text-[#E2136E]" />
// //           <div>
// //             <p className="text-sm font-medium">bKash gateway</p>
// //             <p className="text-xs text-slate-500">Mobile wallet</p>
// //           </div>
// //         </div> */}
// //         <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 flex items-center gap-4">
// //           <AlertTriangle className="h-8 w-8 text-amber-500" />
// //           <div>
// //             <p className="text-sm font-medium">Danger zone</p>
// //             <p className="text-xs text-slate-500">
// //               <Link href="/dashboard/super-admin/system" className="text-amber-600 hover:underline">
// //                 System settings →
// //               </Link>
// //             </p>
// //           </div>
// //         </div>
// //       </div>
// //     </DashboardShell>
// //   );
// // }

// "use client";

// import Link from "next/link";
// import { DashboardShell } from "@/components/layout/DashboardShell";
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
//   UserCircle,
//   Shield,
//   Settings,
//   Activity,
//   AlertTriangle,
//   Crown,
//   CreditCard,
//   Smartphone,
// } from "lucide-react";

// const superNav = [
//   { href: "/dashboard/super-admin", label: "Overview", icon: <TrendingUp size={15} /> },
//   { href: "/dashboard/super-admin/users", label: "All Users", icon: <Users size={15} /> },
//   { href: "/dashboard/super-admin/students", label: "Students", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/super-admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/super-admin/departments", label: "Departments", icon: <Building2 size={15} /> },
//   { href: "/dashboard/super-admin/courses", label: "Courses", icon: <Library size={15} /> },
//   { href: "/dashboard/super-admin/programs", label: "Programs", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/super-admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
//   { href: "/dashboard/super-admin/results", label: "Results", icon: <FileText size={15} /> },
//   { href: "/dashboard/super-admin/payments", label: "Payments", icon: <Wallet size={15} /> },
//   { href: "/dashboard/super-admin/notices", label: "Notices", icon: <Bell size={15} /> },
//   { href: "/dashboard/super-admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
//   { href: "/dashboard/super-admin/system", label: "System", icon: <Settings size={15} /> },
//   { href: "/dashboard/super-admin/audit", label: "Audit Log", icon: <Activity size={15} /> },
//   { href: "/dashboard/super-admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
// ];

// const kpis = [
//   { label: "Total Users", value: "—", sub: "Live from DB", icon: Users, color: "text-indigo-500" },
//   { label: "Admins", value: "—", sub: "ADMIN + SUPER", icon: Crown, color: "text-amber-500" },
//   { label: "Payments", value: "—", sub: "All gateways", icon: Wallet, color: "text-emerald-500" },
//   { label: "System", value: "OK", sub: "Production ready", icon: Shield, color: "text-sky-500" },
// ];

// const modules = [
//   { href: "/dashboard/super-admin/users", title: "User & role control", desc: "Change any role including ADMIN", icon: Users },
//   { href: "/dashboard/super-admin/enrollment", title: "Enrollment", desc: "Full academic enrollment", icon: ClipboardList },
//   { href: "/dashboard/super-admin/results", title: "Results", desc: "All grades overview", icon: FileText },
//   { href: "/dashboard/super-admin/payments", title: "Payment ledger", desc: "Stripe + bKash", icon: Wallet },
//   { href: "/dashboard/super-admin/notices", title: "Global notices", desc: "Publish campus notices", icon: Bell },
//   { href: "/dashboard/super-admin/contact", title: "Contact inbox", desc: "Public form messages", icon: Mail },
//   { href: "/dashboard/super-admin/system", title: "System settings", desc: "Env flags, maintenance", icon: Settings },
//   { href: "/dashboard/super-admin/audit", title: "Audit log", desc: "Sensitive actions trail", icon: Activity },
// ];

// export default function SuperAdminDashboardPage() {
//   return (
//     <DashboardShell
//       title="Super Admin Control Center"
//       nav={superNav}
//       allowedRoles={["SUPER_ADMIN"]}
//     >
//       <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-500">
//         <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide">
//           <Crown size={12} /> Super Admin
//         </span>
//         Highest privilege · Can manage ADMIN accounts
//       </div>

//       <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
//         {kpis.map((k) => (
//           <div
//             key={k.label}
//             className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
//           >
//             <div className="flex items-start justify-between">
//               <div>
//                 <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
//                   {k.label}
//                 </p>
//                 <p className="mt-2 text-2xl font-bold tracking-tight">{k.value}</p>
//                 <p className="mt-1 text-xs text-slate-500">{k.sub}</p>
//               </div>
//               <div
//                 className={`h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center ${k.color}`}
//               >
//                 <k.icon size={18} />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <h2 className="text-sm font-semibold mb-3">Modules</h2>
//       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
//         {modules.map((m) => (
//           <Link
//             key={m.href}
//             href={m.href}
//             className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4 hover:border-amber-500/40 hover:bg-amber-500/5 transition-colors"
//           >
//             <m.icon className="h-5 w-5 text-amber-500 mb-2" />
//             <p className="text-sm font-medium">{m.title}</p>
//             <p className="text-xs text-slate-500 mt-0.5">{m.desc}</p>
//           </Link>
//         ))}
//       </div>

//       <div className="grid sm:grid-cols-3 gap-4">
//         <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex items-center gap-4">
//           <CreditCard className="h-8 w-8 text-indigo-500" />
//           <div>
//             <p className="text-sm font-medium">Stripe gateway</p>
//             <p className="text-xs text-slate-500">Card payments</p>
//           </div>
//         </div>
//         <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex items-center gap-4">
//           <Smartphone className="h-8 w-8 text-[#E2136E]" />
//           <div>
//             <p className="text-sm font-medium">bKash gateway</p>
//             <p className="text-xs text-slate-500">Mobile wallet</p>
//           </div>
//         </div>
//         <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 flex items-center gap-4">
//           <AlertTriangle className="h-8 w-8 text-amber-500" />
//           <div>
//             <p className="text-sm font-medium">Danger zone</p>
//             <p className="text-xs text-slate-500">
//               <Link
//                 href="/dashboard/super-admin/system"
//                 className="text-amber-600 hover:underline"
//               >
//                 System settings →
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </DashboardShell>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
  UserCircle,
  Shield,
  Settings,
  Activity,
  AlertTriangle,
  Crown,
  CreditCard,
  Smartphone,
  Loader2,
} from "lucide-react";

const superNav = [
  { href: "/dashboard/super-admin", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/super-admin/users", label: "All Users", icon: <Users size={15} /> },
  { href: "/dashboard/super-admin/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/super-admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
  { href: "/dashboard/super-admin/departments", label: "Departments", icon: <Building2 size={15} /> },
  { href: "/dashboard/super-admin/courses", label: "Courses", icon: <Library size={15} /> },
  { href: "/dashboard/super-admin/programs", label: "Programs", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/super-admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/super-admin/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/super-admin/payments", label: "Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/super-admin/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/super-admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
  { href: "/dashboard/super-admin/system", label: "System", icon: <Settings size={15} /> },
  { href: "/dashboard/super-admin/audit", label: "Audit Log", icon: <Activity size={15} /> },
  { href: "/dashboard/super-admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const modules = [
  { href: "/dashboard/super-admin/users", title: "User & role control", desc: "Change any role including ADMIN", icon: Users },
  { href: "/dashboard/super-admin/enrollment", title: "Enrollment", desc: "Full academic enrollment", icon: ClipboardList },
  { href: "/dashboard/super-admin/results", title: "Results", desc: "All grades overview", icon: FileText },
  { href: "/dashboard/super-admin/payments", title: "Payment ledger", desc: "Stripe + bKash", icon: Wallet },
  { href: "/dashboard/super-admin/notices", title: "Global notices", desc: "Publish campus notices", icon: Bell },
  { href: "/dashboard/super-admin/contact", title: "Contact inbox", desc: "Public form messages", icon: Mail },
  { href: "/dashboard/super-admin/system", title: "System settings", desc: "Env flags, maintenance", icon: Settings },
  { href: "/dashboard/super-admin/audit", title: "Audit log", desc: "Sensitive actions trail", icon: Activity },
];

type Stats = {
  totalUsers: number;
  totalAdmins: number;
  adminCount: number;
  superCount: number;
  paymentCount: number;
  paymentSum: number;
};

function formatAmount(n: number) {
  if (n >= 10000000) return `৳${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000) return `৳${(n / 100000).toFixed(2)}L`;
  return `৳${Number(n).toLocaleString("en-BD")}`;
}

export default function SuperAdminDashboardPage() {
  const { accessToken } = useAuthStore();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/v1/admin/stats", {
          headers: accessToken
            ? { Authorization: `Bearer ${accessToken}` }
            : {},
          cache: "no-store",
        });
        const json = await res.json();
        if (res.ok && json.data) setStats(json.data);
      } catch {
        setStats(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [accessToken]);

  const kpis = [
    {
      label: "Total Users",
      value: loading ? "…" : String(stats?.totalUsers ?? 0),
      sub: "All roles in system",
      icon: Users,
      color: "text-indigo-500",
    },
    {
      label: "Total Admins",
      value: loading ? "…" : String(stats?.totalAdmins ?? 0),
      sub: stats
        ? `ADMIN ${stats.adminCount} · SUPER ${stats.superCount}`
        : "ADMIN + SUPER_ADMIN",
      icon: Crown,
      color: "text-amber-500",
    },
    {
      label: "Payments",
      value: loading
        ? "…"
        : formatAmount(stats?.paymentSum ?? 0),
      sub: loading
        ? "Loading…"
        : `${stats?.paymentCount ?? 0} completed`,
      icon: Wallet,
      color: "text-emerald-500",
    },
    {
      label: "System",
      value: "OK",
      sub: "Production ready",
      icon: Shield,
      color: "text-sky-500",
    },
  ];

  return (
    <DashboardShell
      title="Super Admin Control Center"
      nav={superNav}
      allowedRoles={["SUPER_ADMIN"]}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide">
          <Crown size={12} /> Super Admin
        </span>
        Highest privilege · Can manage ADMIN accounts
      </div>

      {loading && (
        <div className="mb-3 flex items-center gap-2 text-xs text-slate-400">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Loading live stats…
        </div>
      )}

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                  {k.label}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight">
                  {k.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{k.sub}</p>
              </div>
              <div
                className={`h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center ${k.color}`}
              >
                <k.icon size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-sm font-semibold mb-3">Modules</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {modules.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4 hover:border-amber-500/40 hover:bg-amber-500/5 transition-colors"
          >
            <m.icon className="h-5 w-5 text-amber-500 mb-2" />
            <p className="text-sm font-medium">{m.title}</p>
            <p className="text-xs text-slate-500 mt-0.5">{m.desc}</p>
          </Link>
        ))}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex items-center gap-4">
          <CreditCard className="h-8 w-8 text-indigo-500" />
          <div>
            <p className="text-sm font-medium">Stripe gateway</p>
            <p className="text-xs text-slate-500">Card payments</p>
          </div>
        </div>
        
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 flex items-center gap-4">
          <AlertTriangle className="h-8 w-8 text-amber-500" />
          <div>
            <p className="text-sm font-medium">Danger zone</p>
            <p className="text-xs text-slate-500">
              <Link
                href="/dashboard/super-admin/system"
                className="text-amber-600 hover:underline"
              >
                System settings →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}