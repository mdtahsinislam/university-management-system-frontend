

// //D:\university-management-system-frontend\src\app\dashboard\department\profile\page.tsx
// "use client";

// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { useAuthStore } from "@/store/authStore";
// import {
//   BookOpen, ClipboardList, Users, GraduationCap, Building2,
//   FileText, Bell, UserCircle, TrendingUp,
// } from "lucide-react";

// const deptNav = [
//   { href: "/dashboard/department", label: "Overview", icon: <TrendingUp size={15} /> },
//   { href: "/dashboard/department/courses", label: "Courses", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/department/faculty", label: "Faculty", icon: <Users size={15} /> },
//   { href: "/dashboard/department/students", label: "Students", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/department/sections", label: "Sections", icon: <Building2 size={15} /> },
//   { href: "/dashboard/department/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
//   { href: "/dashboard/department/results", label: "Results", icon: <FileText size={15} /> },
//   { href: "/dashboard/department/notices", label: "Notices", icon: <Bell size={15} /> },
//   { href: "/dashboard/department/profile", label: "Profile", icon: <UserCircle size={15} /> },
// ];

// export default function DeptProfilePage() {
//   const user = useAuthStore((s) => s.user);

//   return (
//     <DashboardShell title="Profile" nav={deptNav} allowedRoles={["DEPARTMENT_ADMIN"]}>
//       <div className="max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 space-y-4">
//         <div className="flex items-center gap-4">
//           <div className="h-16 w-16 rounded-2xl bg-indigo-500/15 flex items-center justify-center">
//             <UserCircle className="h-8 w-8 text-indigo-500" />
//           </div>
//           <div>
//             <p className="font-semibold text-lg">{user?.name || "Dept Admin"}</p>
//             <p className="text-sm text-slate-500">{user?.email}</p>
//             <p className="text-xs text-indigo-500 font-semibold uppercase mt-1">
//               {user?.role || "DEPARTMENT_ADMIN"}
//             </p>
//           </div>
//         </div>
//         <div className="text-sm space-y-2 pt-2 border-t border-slate-100 dark:border-white/5">
//           <div className="flex justify-between">
//             <span className="text-slate-500">Department</span>
//             <span className="font-medium">CSE</span>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-slate-500">Office</span>
//             <span className="font-medium">Building A, Room 201</span>
//           </div>
//         </div>
//       </div>
//     </DashboardShell>
//   );
// }




"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  BookOpen,
  ClipboardList,
  Users,
  GraduationCap,
  Building2,
  FileText,
  Bell,
  UserCircle,
  TrendingUp,
} from "lucide-react";

const deptNav = [
  { href: "/dashboard/department", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/department/courses", label: "Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/department/faculty", label: "Faculty", icon: <Users size={15} /> },
  { href: "/dashboard/department/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/department/sections", label: "Sections", icon: <Building2 size={15} /> },
  { href: "/dashboard/department/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/department/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/department/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/department/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

export default function DeptProfilePage() {
  const user = useAuthStore((s) => s.user);

  return (
    <DashboardShell
      title="Profile"
      nav={deptNav}
      allowedRoles={["DEPARTMENT_ADMIN"]}
    >
      <div className="max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 space-y-4">
        <div className="flex items-center gap-4">
          {/* Avatar — same pattern as Navbar / DashboardShell */}
          {user?.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatar}
              alt={user.name || "Profile"}
              className="h-16 w-16 rounded-2xl object-cover border border-indigo-500/20 shadow-sm"
            />
          ) : (
            <div className="h-16 w-16 rounded-2xl bg-indigo-500/15 flex items-center justify-center border border-indigo-500/10">
              <UserCircle className="h-8 w-8 text-indigo-500" />
            </div>
          )}

          <div className="min-w-0">
            <p className="font-semibold text-lg truncate">
              {user?.name || "Dept Admin"}
            </p>
            <p className="text-sm text-slate-500 truncate">{user?.email}</p>
            <p className="text-xs text-indigo-500 font-semibold uppercase mt-1">
              {user?.role?.replace(/_/g, " ") || "DEPARTMENT ADMIN"}
            </p>
          </div>
        </div>

        <div className="text-sm space-y-2 pt-2 border-t border-slate-100 dark:border-white/5">
          <div className="flex justify-between gap-3">
            <span className="text-slate-500">Department</span>
            <span className="font-medium">CSE</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-500">Office</span>
            <span className="font-medium">Building A, Room 201</span>
          </div>
          {user?.phone && (
            <div className="flex justify-between gap-3">
              <span className="text-slate-500">Phone</span>
              <span className="font-medium">{user.phone}</span>
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}