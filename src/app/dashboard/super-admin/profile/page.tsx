//D:\university-management-system-frontend\src\app\dashboard\admin\profile\page.tsx


"use client";

import { useAuthStore } from "@/store/authStore";
import { DashboardShell } from "@/components/layout/DashboardShell";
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
  ShieldCheck,
  Mail as MailIcon,
  Phone,
  CalendarDays,
  IdCard,
  Crown,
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

export default function AdminProfilePage() {
  const { user: me, isHydrated } = useAuthStore();

  const role = me?.role || "ADMIN";

  return (
    <DashboardShell
      title="Admin Profile"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <div className="space-y-6">

        {/* Page Heading */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            My Profile
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            View your administrator account information.
          </p>
        </div>

        {!isHydrated ? (
          <div className="py-16 text-center text-slate-500">
            Loading profile...
          </div>
        ) : !me ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-600">
            Admin profile information not found. Please login again.
          </div>
        ) : (
          <>
            {/* Profile Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-700 via-orange-500 to-blue-700 p-7 md:p-10 text-white shadow-xl">

              <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-blue-300/20 blur-2xl" />

              <div className="relative flex flex-col md:flex-row items-center gap-6">

                {/* Avatar */}
                <div className="h-28 w-28 shrink-0 rounded-3xl border-4 border-white/30 bg-white/15 flex items-center justify-center overflow-hidden shadow-lg">
                  {me.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={me.avatar}
                      alt={me.name || "Admin"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserCircle size={76} className="text-white" />
                  )}
                </div>

                {/* Name and Role */}
                <div className="text-center md:text-left flex-1">
                  <div className="flex flex-wrap justify-center md:justify-start items-center gap-2">
                    <h1 className="text-2xl md:text-3xl font-bold">
                      {me.name || "Administrator"}
                    </h1>

                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                      <ShieldCheck size={14} />
                      Verified Admin
                    </span>
                  </div>

                  <p className="mt-2 text-indigo-100">
                    {me.email}
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-3">
                    <span className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2 text-sm">
                      <Crown size={16} />
                      {role.replace(/_/g, " ")}
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-400/20 px-4 py-2 text-sm">
                      <span className="h-2 w-2 rounded-full bg-emerald-300" />
                      Active Account
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Information */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Personal Information */}
              <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1525] p-6 shadow-sm">

                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                    <UserCircle className="text-indigo-500" size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                      Personal Information
                    </h3>
                    <p className="text-xs text-slate-500">
                      Your account details
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <InfoItem
                    icon={<UserCircle size={18} />}
                    label="Full Name"
                    value={me.name}
                  />

                  <InfoItem
                    icon={<MailIcon size={18} />}
                    label="Email Address"
                    value={me.email}
                  />

                  <InfoItem
                    icon={<Phone size={18} />}
                    label="Phone Number"
                    value={me.phone}
                  />

                  <InfoItem
                    icon={<IdCard size={18} />}
                    label="Account ID"
                    value={me.id}
                  />

                  <InfoItem
                    icon={<ShieldCheck size={18} />}
                    label="Account Role"
                    value={role.replace(/_/g, " ")}
                  />

                  <InfoItem
                    icon={<CalendarDays size={18} />}
                    label="Student ID"
                    value={me.studentId}
                  />

                </div>
              </div>

              {/* Account Summary */}
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1525] p-6 shadow-sm">

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
                  Account Summary
                </h3>

                <div className="space-y-5">

                  <div className="rounded-xl bg-indigo-50 dark:bg-indigo-500/10 p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Account Type
                    </p>
                    <p className="mt-2 font-bold text-indigo-600 dark:text-indigo-400">
                      Administrator
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Account Status
                    </p>
                    <p className="mt-2 font-bold text-emerald-600 dark:text-emerald-400">
                      Active
                    </p>
                  </div>

                  <div className="rounded-xl bg-purple-50 dark:bg-purple-500/10 p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Permissions
                    </p>
                    <p className="mt-2 font-bold text-purple-600 dark:text-purple-400">
                      {role === "SUPER_ADMIN"
                        ? "Full System Access"
                        : "Admin Access"}
                    </p>
                  </div>

                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardShell>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string | null;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 dark:border-white/5 p-4">
      <div className="mt-1 text-green-500">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {label}
        </p>

        <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200 break-all">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}
