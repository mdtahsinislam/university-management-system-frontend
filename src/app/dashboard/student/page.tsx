// "use client";

// import { DashboardShell } from "@/components/layout/DashboardShell";
// import {
//   BookOpen,
//   ClipboardList,
//   CreditCard,
//   User,
//   Calendar,
// } from "lucide-react";

// const nav = [
//   { href: "/dashboard/student", label: "Overview", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/student/courses", label: "My Courses", icon: <ClipboardList size={15} /> },
//   { href: "/dashboard/student/fees", label: "Fees & Payments", icon: <CreditCard size={15} /> },
//   { href: "/dashboard/student/profile", label: "Profile", icon: <User size={15} /> },
// ];

// export default function StudentDashboardPage() {
//   return (
//     <DashboardShell
//       title="Student Dashboard"
//       nav={nav}
//       allowedRoles={["STUDENT", "SUPER_ADMIN"]}
//     >
//       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//         {[
//           { label: "Enrolled Courses", value: "5", color: "text-indigo-500" },
//           { label: "Current GPA", value: "3.72", color: "text-emerald-500" },
//           { label: "Pending Fees", value: "৳12,500", color: "text-amber-500" },
//           { label: "Attendance", value: "92%", color: "text-cyan-500" },
//         ].map((s) => (
//           <div key={s.label} className="card p-5">
//             <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
//               {s.label}
//             </p>
//             <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
//           </div>
//         ))}
//       </div>

//       <div className="card p-6">
//         <div className="flex items-center gap-2 mb-4">
//           <Calendar className="h-5 w-5 text-indigo-500" />
//           <h2 className="font-semibold">Upcoming</h2>
//         </div>
//         <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
//           <li className="flex justify-between border-b border-slate-100 dark:border-white/5 pb-2">
//             <span>Midterm — CSE-3101</span>
//             <span className="text-slate-400">Oct 30</span>
//           </li>
//           <li className="flex justify-between border-b border-slate-100 dark:border-white/5 pb-2">
//             <span>Assignment due — MATH-2201</span>
//             <span className="text-slate-400">Nov 02</span>
//           </li>
//           <li className="flex justify-between">
//             <span>Fee payment deadline</span>
//             <span className="text-amber-500">Nov 05</span>
//           </li>
//         </ul>
//       </div>
//     </DashboardShell>
//   );
// }


//D:\university-management-system-frontend\src\app\dashboard\student\page.tsx
"use client";

import Link from "next/link";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen,
  ClipboardList,
  Calendar,
  GraduationCap,
  FileText,
  Wallet,
  Bell,
  UserCircle,
  TrendingUp,
  Clock,
  CheckCircle2,
} from "lucide-react";

const studentNav = [
  { href: "/dashboard/student", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/student/courses", label: "My Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/student/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/student/attendance", label: "Attendance", icon: <Calendar size={15} /> },
  { href: "/dashboard/student/results", label: "Results", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/student/transcript", label: "Transcript", icon: <FileText size={15} /> },
  { href: "/dashboard/student/fees", label: "Fees & Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/student/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/student/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const stats = [
  { label: "Enrolled Courses", value: "5", sub: "This semester", icon: BookOpen, color: "text-indigo-500" },
  { label: "Attendance", value: "92%", sub: "Overall", icon: CheckCircle2, color: "text-emerald-500" },
  { label: "CGPA", value: "3.65", sub: "Out of 4.00", icon: GraduationCap, color: "text-purple-500" },
  { label: "Fee Due", value: "৳12,000", sub: "Pay by 15 Dec", icon: Wallet, color: "text-amber-500" },
];

const upcoming = [
  { title: "CSE-310 Midterm", date: "5 Dec 2026", type: "Exam" },
  { title: "SE Lab Submission", date: "8 Dec 2026", type: "Assignment" },
  { title: "Fee Payment Deadline", date: "15 Dec 2026", type: "Payment" },
];

export default function StudentDashboardPage() {
  return (
    <DashboardShell
      title="Student Overview"
      nav={studentNav}
      allowedRoles={["STUDENT"]}
    >
      {/* Stats */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                  {s.label}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight">{s.value}</p>
                <p className="mt-1 text-xs text-slate-500">{s.sub}</p>
              </div>
              <div className={`h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center ${s.color}`}>
                <s.icon size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick actions */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
          <h2 className="text-sm font-semibold mb-4">Quick actions</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {/* dashboard/student/enrollment */}
            <Link
              href="/courses"
              className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors"
            >
              <ClipboardList className="h-5 w-5 text-indigo-500" />
              <div>
                <p className="text-sm font-medium">Course Enrollment</p>
                <p className="text-xs text-slate-500">Register for new courses</p>
              </div>
            </Link>
            <Link
              href="/dashboard/student/fees"
              className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors"
            >
              <Wallet className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-sm font-medium">Pay Fees</p>
                <p className="text-xs text-slate-500">Stripe / bKash</p>
              </div>
            </Link>
            <Link
              href="/dashboard/student/results"
              className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors"
            >
              <GraduationCap className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm font-medium">View Results</p>
                <p className="text-xs text-slate-500">Grades & GPA</p>
              </div>
            </Link>
            <Link
              href="/dashboard/student/attendance"
              className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors"
            >
              <Calendar className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-sm font-medium">Attendance</p>
                <p className="text-xs text-slate-500">Check your record</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Upcoming */}
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock size={16} className="text-slate-400" />
            Upcoming
          </h2>
          <ul className="space-y-3">
            {upcoming.map((u) => (
              <li
                key={u.title}
                className="flex items-start justify-between gap-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] px-3 py-2.5"
              >
                <div>
                  <p className="text-sm font-medium">{u.title}</p>
                  <p className="text-xs text-slate-500">{u.date}</p>
                </div>
                <span className="text-[10px] uppercase tracking-wide font-semibold text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full shrink-0">
                  {u.type}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}