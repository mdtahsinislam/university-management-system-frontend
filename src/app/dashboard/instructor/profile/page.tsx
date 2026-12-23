"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  BookOpen, ClipboardList, Calendar, GraduationCap, Users,
  Bell, UserCircle, TrendingUp, Building2,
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

export default function InstructorProfilePage() {
  const user = useAuthStore((s) => s.user);

  return (
    <DashboardShell title="Profile" nav={instructorNav} allowedRoles={["INSTRUCTOR"]}>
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
            <p className="font-semibold text-lg">{user?.name || "Demo Instructor"}</p>
            <p className="text-sm text-slate-500">{user?.email}</p>
            <p className="text-xs text-indigo-500 font-semibold uppercase mt-1">
              {user?.role || "INSTRUCTOR"}
            </p>
          </div>
        </div>
        <div className="text-sm space-y-2 pt-2 border-t border-slate-100 dark:border-white/5">
          <div className="flex justify-between">
            <span className="text-slate-500">Department</span>
            <span className="font-medium">CSE</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Designation</span>
            <span className="font-medium">Lecturer</span>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}