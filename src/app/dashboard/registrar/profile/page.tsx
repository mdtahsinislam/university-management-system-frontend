//D:\university-management-system-frontend\src\app\dashboard\registrar\profile\page.tsx
"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  BookOpen, ClipboardList, GraduationCap, FileText, UserPlus,
  Calendar, Bell, UserCircle, TrendingUp,
} from "lucide-react";

const registrarNav = [
  { href: "/dashboard/registrar", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/registrar/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/registrar/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/registrar/transcripts", label: "Transcripts", icon: <FileText size={15} /> },
  { href: "/dashboard/registrar/admissions", label: "Admissions", icon: <UserPlus size={15} /> },
  { href: "/dashboard/registrar/courses", label: "Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/registrar/calendar", label: "Calendar", icon: <Calendar size={15} /> },
  { href: "/dashboard/registrar/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/registrar/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

export default function RegistrarProfilePage() {
  const user = useAuthStore((s) => s.user);

  return (
    <DashboardShell title="Profile" nav={registrarNav} allowedRoles={["REGISTRAR"]}>
      <div className="max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 space-y-4">
        <div className="flex items-center gap-4">
          {user?.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatar}
              alt={user.name || "Profile"}
              className="h-16 w-16 rounded-2xl object-cover border border-indigo-500/20"
            />
          ) : (
            <div className="h-16 w-16 rounded-2xl bg-indigo-500/15 flex items-center justify-center">
              <UserCircle className="h-8 w-8 text-indigo-500" />
            </div>
          )}
          <div className="min-w-0">
            <p className="font-semibold text-lg truncate">{user?.name || "Registrar"}</p>
            <p className="text-sm text-slate-500 truncate">{user?.email}</p>
            <p className="text-xs text-indigo-500 font-semibold uppercase mt-1">
              {user?.role?.replace(/_/g, " ") || "REGISTRAR"}
            </p>
          </div>
        </div>
        <div className="text-sm space-y-2 pt-2 border-t border-slate-100 dark:border-white/5">
          <div className="flex justify-between">
            <span className="text-slate-500">Office</span>
            <span className="font-medium">Registrar Building, Room 101</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Hours</span>
            <span className="font-medium">Sun–Thu, 9:00–17:00</span>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}