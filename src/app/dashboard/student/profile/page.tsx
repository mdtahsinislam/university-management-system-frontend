//D:\university-management-system-frontend\src\app\dashboard\student\profile\page.tsx

"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  BookOpen, ClipboardList, Calendar, GraduationCap,
  FileText, Wallet, Bell, UserCircle, TrendingUp,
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

export default function StudentProfilePage() {
  const user = useAuthStore((s) => s.user);

  return (
    <DashboardShell title="Profile" nav={studentNav} allowedRoles={["STUDENT"]}>
      <div className="max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 space-y-4">
        <div className="flex items-center gap-4">
          {user?.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.avatar} alt="" className="h-16 w-16 rounded-2xl object-cover" />
          ) : (
            <div className="h-16 w-16 rounded-2xl bg-indigo-500/15 flex items-center justify-center">
              <UserCircle className="h-8 w-8 text-indigo-500" />
            </div>
          )}
          <div>
            <p className="font-semibold text-lg">{user?.name}</p>
            <p className="text-sm text-slate-500">{user?.email}</p>
            <p className="text-xs text-indigo-500 font-semibold uppercase mt-1">
              {user?.role}
            </p>
          </div>
        </div>
        {/* <p className="text-xs text-slate-500">
          Profile edit API can be wired later (`PATCH /api/v1/users/me`).
        </p> */}
      </div>
    </DashboardShell>
  );
}