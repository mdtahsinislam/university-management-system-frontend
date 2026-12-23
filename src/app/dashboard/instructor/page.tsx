// "use client";

// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { BookOpen, Users, ClipboardCheck, User } from "lucide-react";

// const nav = [
//   { href: "/dashboard/instructor", label: "My Courses", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/instructor/attendance", label: "Attendance", icon: <ClipboardCheck size={15} /> },
//   { href: "/dashboard/instructor/students", label: "Students", icon: <Users size={15} /> },
//   { href: "/dashboard/instructor/profile", label: "Profile", icon: <User size={15} /> },
// ];

// export default function InstructorDashboardPage() {
//   return (
//     <DashboardShell
//       title="Instructor Dashboard"
//       nav={nav}
//       allowedRoles={["INSTRUCTOR", "SUPER_ADMIN"]}
//     >
//       <div className="card p-6">
//         <h2 className="font-semibold mb-2">Assigned Courses</h2>
//         <p className="text-sm text-slate-500 dark:text-slate-400">
//           Course sections, attendance marking, and grade entry will appear here
//           once backend APIs are connected.
//         </p>
//       </div>
//     </DashboardShell>
//   );
// }


"use client";

import Link from "next/link";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen,
  ClipboardList,
  Calendar,
  GraduationCap,
  Users,
  Bell,
  UserCircle,
  TrendingUp,
  Building2,
  Clock,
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

const stats = [
  { label: "Active Courses", value: "3", sub: "This semester", icon: BookOpen, color: "text-indigo-500" },
  { label: "Students", value: "142", sub: "Across sections", icon: Users, color: "text-emerald-500" },
  { label: "Pending Marks", value: "2", sub: "Exams to grade", icon: GraduationCap, color: "text-amber-500" },
  { label: "Classes Today", value: "2", sub: "CSE-310, CSE-320", icon: Calendar, color: "text-purple-500" },
];

const today = [
  { time: "09:00 – 10:30", course: "CSE-310 Database Systems", room: "Lab-3" },
  { time: "14:00 – 15:30", course: "CSE-320 Software Engineering", room: "R-204" },
];

export default function InstructorDashboardPage() {
  return (
    <DashboardShell title="Instructor Overview" nav={instructorNav} allowedRoles={["INSTRUCTOR"]}>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{s.label}</p>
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
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
          <h2 className="text-sm font-semibold mb-4">Quick actions</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <Link href="/dashboard/instructor/attendance" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <Calendar className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-sm font-medium">Take Attendance</p>
                <p className="text-xs text-slate-500">Mark present / absent</p>
              </div>
            </Link>
            <Link href="/dashboard/instructor/marks" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <GraduationCap className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-sm font-medium">Enter Marks</p>
                <p className="text-xs text-slate-500">Midterm / Final / Lab</p>
              </div>
            </Link>
            <Link href="/dashboard/instructor/exams" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <ClipboardList className="h-5 w-5 text-indigo-500" />
              <div>
                <p className="text-sm font-medium">Manage Exams</p>
                <p className="text-xs text-slate-500">Schedule & publish</p>
              </div>
            </Link>
            <Link href="/dashboard/instructor/students" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <Users className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm font-medium">View Students</p>
                <p className="text-xs text-slate-500">Section-wise roster</p>
              </div>
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock size={16} className="text-slate-400" />
            Today&apos;s classes
          </h2>
          <ul className="space-y-3">
            {today.map((c) => (
              <li key={c.course} className="rounded-xl bg-slate-50 dark:bg-white/[0.03] px-3 py-2.5">
                <p className="text-xs text-indigo-500 font-medium">{c.time}</p>
                <p className="text-sm font-medium mt-0.5">{c.course}</p>
                <p className="text-xs text-slate-500">{c.room}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}