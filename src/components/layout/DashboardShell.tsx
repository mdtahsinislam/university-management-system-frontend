

// //D:\university-management-system-frontend\src\components\layout\DashboardShell.tsx
// "use client";

// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useAuthStore } from "@/store/authStore";
// import { useEffect, useState } from "react";
// import { cn } from "@/lib/utils";
// import { ThemeToggle } from "@/components/ThemeToggle";
// import type { UserRole } from "@/types";
// import {
//   PanelLeftClose,
//   PanelLeftOpen,
//   Menu,
//   X,
//   LogOut,
//   ChevronRight,
//   GraduationCap,
//   UserCircle,
//   LayoutDashboard,
// } from "lucide-react";

// type NavItem = {
//   href: string;
//   label: string;
//   icon?: React.ReactNode;
// };

// export function DashboardShell({
//   title,
//   nav,
//   children,
//   allowedRoles,
// }: {
//   title: string;
//   nav: NavItem[];
//   children: React.ReactNode;
//   allowedRoles: UserRole[];
// }) {
//   const { user, isHydrated, logout, hasRole } = useAuthStore();
//   const router = useRouter();
//   const pathname = usePathname();
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

//   useEffect(() => {
//     if (!isHydrated) return;
//     if (!user) {
//       router.replace("/login");
//       return;
//     }
//     if (!hasRole(...allowedRoles)) {
//       // redirect to role-based dashboard
//       const roleHome: Partial<Record<UserRole, string>> = {
//         STUDENT: "/dashboard/student",
//         INSTRUCTOR: "/dashboard/instructor",
//         SUPER_ADMIN: "/dashboard/admin",
//         DEPARTMENT_ADMIN: "/dashboard/admin",
//         REGISTRAR: "/dashboard/admin",
//         FINANCE: "/dashboard/finance",
//       };
//       router.replace(roleHome[user.role] || "/login");
//     }
//   }, [isHydrated, user, hasRole, allowedRoles, router]);

//   useEffect(() => {
//     if (typeof window !== "undefined" && window.innerWidth < 768) {
//       setIsSidebarOpen(false);
//     }
//   }, [pathname]);

//   if (!isHydrated || !user) {
//     return (
//       <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] grid place-items-center">
//         <div className="flex flex-col items-center gap-4">
//           <div className="relative">
//             <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
//               <GraduationCap className="h-6 w-6 text-indigo-500 dark:text-indigo-400 animate-pulse" />
//             </div>
//           </div>
//           <p className="text-sm text-slate-500 dark:text-slate-400 animate-pulse">
//             Loading University Portal...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 relative overflow-x-hidden transition-colors">
//       {/* Background glow (dark only) */}
//       <div className="pointer-events-none fixed inset-0 overflow-hidden hidden dark:block">
//         <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />
//         <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-purple-600/5 blur-[120px]" />
//       </div>

//       {/* Mobile Header */}
//       <header className="md:hidden sticky top-0 z-[60] h-16 border-b border-slate-200 dark:border-white/[0.07] bg-white/90 dark:bg-[#0b1120]/95 backdrop-blur-xl">
//         <div className="h-full px-4 flex items-center justify-between">
//           <Link href="/" className="group flex items-center gap-2.5">
//             <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
//               <GraduationCap className="h-4 w-4 text-white" />
//             </div>
//             <div className="font-bold text-lg tracking-tight">
//               Uni<span className="text-indigo-500 dark:text-indigo-400">Portal</span>
//             </div>
//           </Link>
//           <div className="flex items-center gap-2">
//             <ThemeToggle />
//             <button
//               type="button"
//               onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//               className="h-10 w-10 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] flex items-center justify-center text-slate-600 dark:text-slate-300"
//               aria-label="Toggle sidebar"
//             >
//               {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Mobile Backdrop */}
//       {isSidebarOpen && (
//         <div
//           className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
//           onClick={() => setIsSidebarOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={cn(
//           "fixed top-0 left-0 z-50 h-screen flex flex-col border-r border-slate-200 dark:border-white/[0.07] bg-white/95 dark:bg-[#0a1020]/95 backdrop-blur-2xl shadow-xl transition-all duration-300 ease-in-out overflow-hidden",
//           isSidebarOpen ? "w-72" : "w-20",
//           isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
//         )}
//       >
//         <div className="h-20 px-4 border-b border-slate-100 dark:border-white/[0.06] flex items-center">
//           <div className="w-full flex items-center justify-between">
//             <Link
//               href="/"
//               className={cn(
//                 "flex items-center gap-3 min-w-0 group",
//                 !isSidebarOpen && "md:mx-auto"
//               )}
//             >
//               <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
//                 <GraduationCap className="h-5 w-5 text-white" />
//               </div>
//               <div
//                 className={cn(
//                   "overflow-hidden transition-all duration-300",
//                   !isSidebarOpen && "md:w-0 md:opacity-0 md:invisible"
//                 )}
//               >
//                 <div className="font-bold text-xl whitespace-nowrap tracking-tight">
//                   Uni<span className="text-indigo-500 dark:text-indigo-400">Portal</span>
//                 </div>
//                 <div className="text-[10px] text-slate-500 whitespace-nowrap tracking-[0.2em] uppercase">
//                   Management
//                 </div>
//               </div>
//             </Link>
//             <button
//               type="button"
//               onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//               className={cn(
//                 "hidden md:flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.07]",
//                 !isSidebarOpen && "md:hidden"
//               )}
//             >
//               <PanelLeftClose size={18} />
//             </button>
//           </div>
//         </div>

//         {!isSidebarOpen && (
//           <div className="hidden md:flex justify-center py-4">
//             <button
//               type="button"
//               onClick={() => setIsSidebarOpen(true)}
//               className="h-10 w-10 rounded-xl border border-slate-200 dark:border-white/[0.07] flex items-center justify-center text-slate-400 hover:text-indigo-500"
//             >
//               <PanelLeftOpen size={18} />
//             </button>
//           </div>
//         )}

//         {/* User Profile */}
//         <div
//           className={cn(
//             "mx-3 mt-4 mb-5 rounded-2xl border border-slate-100 dark:border-white/[0.06] bg-slate-50 dark:bg-white/[0.025] p-3",
//             !isSidebarOpen && "md:border-transparent md:bg-transparent md:px-0 md:flex md:justify-center"
//           )}
//         >
//           <div className="flex items-center gap-3">
//             <div className="relative shrink-0">
//               <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 border border-slate-200 dark:border-white/[0.08] flex items-center justify-center">
//                 <UserCircle className="h-5 w-5 text-slate-500 dark:text-slate-300" />
//               </div>
//               <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-white dark:border-[#0a1020]" />
//             </div>
//             <div
//               className={cn(
//                 "min-w-0 transition-all duration-300",
//                 !isSidebarOpen && "md:w-0 md:opacity-0 md:overflow-hidden"
//               )}
//             >
//               <p className="text-sm font-medium truncate">{user.name}</p>
//               <span className="text-[10px] uppercase tracking-wider text-indigo-500 dark:text-indigo-400 font-semibold">
//                 {user.role.replace("_", " ")}
//               </span>
//             </div>
//           </div>
//         </div>

//         <div
//           className={cn(
//             "px-5 mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-600",
//             !isSidebarOpen && "md:hidden"
//           )}
//         >
//           Navigation
//         </div>

//         <nav className="px-3 space-y-1 flex-1 overflow-y-auto">
//           {nav.map((item) => {
//             const isActive =
//               pathname === item.href || pathname.startsWith(`${item.href}/`);
//             return (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 title={!isSidebarOpen ? item.label : undefined}
//                 className={cn(
//                   "group relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium whitespace-nowrap transition-all duration-200",
//                   isSidebarOpen ? "justify-start" : "md:justify-center",
//                   isActive
//                     ? "bg-gradient-to-r from-indigo-500/15 to-purple-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/10"
//                     : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.045] border border-transparent"
//                 )}
//               >
//                 {isActive && (
//                   <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-0.5 rounded-full bg-gradient-to-b from-indigo-400 to-purple-500" />
//                 )}
//                 <span
//                   className={cn(
//                     "h-8 w-8 rounded-lg flex items-center justify-center shrink-0",
//                     isActive
//                       ? "bg-indigo-500/15 text-indigo-500 dark:text-indigo-400"
//                       : "bg-slate-100 dark:bg-white/[0.025] text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
//                   )}
//                 >
//                   {item.icon || <ChevronRight size={15} />}
//                 </span>
//                 <span
//                   className={cn(
//                     "transition-all duration-300",
//                     !isSidebarOpen && "md:w-0 md:opacity-0 md:overflow-hidden"
//                   )}
//                 >
//                   {item.label}
//                 </span>
//               </Link>
//             );
//           })}
//         </nav>

//         <div className="p-3 mt-4 border-t border-slate-100 dark:border-white/[0.06]">
//           <button
//             type="button"
//             onClick={() => {
//               logout();
//               router.push("/login");
//             }}
//             className={cn(
//               "group flex items-center gap-3 w-full rounded-xl px-3 py-3 text-sm font-medium text-slate-500 dark:text-slate-400 border border-transparent hover:border-red-500/10 hover:bg-red-50 dark:hover:bg-red-500/[0.07] hover:text-red-600 dark:hover:text-red-300 transition-all",
//               !isSidebarOpen && "md:justify-center"
//             )}
//           >
//             <span className="h-8 w-8 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-white/[0.025] group-hover:bg-red-100 dark:group-hover:bg-red-500/10 shrink-0">
//               <LogOut size={16} />
//             </span>
//             <span
//               className={cn(
//                 "transition-all duration-300",
//                 !isSidebarOpen && "md:w-0 md:opacity-0 md:overflow-hidden"
//               )}
//             >
//               Logout
//             </span>
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <div
//         className={cn(
//           "relative min-h-screen transition-all duration-300",
//           isSidebarOpen ? "md:pl-72" : "md:pl-20"
//         )}
//       >
//         <header className="hidden md:flex h-20 sticky top-0 z-30 border-b border-slate-200 dark:border-white/[0.06] bg-white/80 dark:bg-[#070b14]/80 backdrop-blur-xl items-center justify-between px-8">
//           <div className="flex items-center gap-3">
//             <div>
//               <p className="text-xs text-slate-500 mb-0.5">Workspace</p>
//               <div className="flex items-center gap-2">
//                 <h2 className="text-sm font-semibold">UniPortal</h2>
//                 <ChevronRight size={14} className="text-slate-400" />
//                 <span className="text-sm text-slate-500 dark:text-slate-400">
//                   {title}
//                 </span>
//               </div>
//             </div>
//           </div>
//           <div className="flex items-center gap-3">
//             {/* Theme Toggle - replaces the "Online" indicator area */}
//             <ThemeToggle />
//             <div className="hidden lg:flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-white/[0.025] px-3 py-1.5">
//               <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/40" />
//               <span className="text-xs text-slate-500 dark:text-slate-400">
//                 Online
//               </span>
//             </div>
//             <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/10 flex items-center justify-center">
//               <UserCircle className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
//             </div>
//           </div>
//         </header>

//         <main className="relative px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
//           <div className="mb-8">
//             <div className="flex items-center gap-2 mb-2">
//               <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />
//               <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-500 dark:text-indigo-400">
//                 Dashboard
//               </span>
//             </div>
//             <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
//               {title}
//             </h1>
//             <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//               Manage your academic workspace and stay productive.
//             </p>
//           </div>
//           <div className="relative">{children}</div>
//         </main>
//       </div>
//     </div>
//   );
// }

























//D:\university-management-system-frontend\src\components\layout\DashboardShell.tsx


"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { UserRole } from "@/types";
import {
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  LogOut,
  ChevronRight,
  GraduationCap,
  UserCircle,
} from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon?: React.ReactNode;
};

export function DashboardShell({
  title,
  nav,
  children,
  allowedRoles,
}: {
  title: string;
  nav: NavItem[];
  children: React.ReactNode;
  allowedRoles: UserRole[];
}) {
  const { user, isHydrated, logout, hasRole } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    if (!isHydrated) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    
       if (!hasRole(...allowedRoles)) {
  const roleHome: Partial<Record<UserRole, string>> = {
    STUDENT: "/dashboard/student",
    INSTRUCTOR: "/dashboard/instructor",
    DEPARTMENT_ADMIN: "/dashboard/department", // ✅ was /dashboard/admin
    REGISTRAR: "/dashboard/registrar",         // later Step 4
    FINANCE: "/dashboard/finance",
    ADMIN: "/dashboard/admin",
    SUPER_ADMIN: "/dashboard/super-admin",
  };
  router.replace(roleHome[user.role] || "/login");
} 



  }, [isHydrated, user, hasRole, allowedRoles, router]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, [pathname]);

  if (!isHydrated || !user) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] grid place-items-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-indigo-500 dark:text-indigo-400 animate-pulse" />
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 animate-pulse">
            Loading University Portal...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 relative overflow-x-hidden transition-colors">
      {/* Background glow (dark only) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden hidden dark:block">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-purple-600/5 blur-[120px]" />
      </div>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-[60] h-16 border-b border-slate-200 dark:border-white/[0.07] bg-white/90 dark:bg-[#0b1120]/95 backdrop-blur-xl">
        <div className="h-full px-4 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <div className="font-bold text-lg tracking-tight">
              Uni<span className="text-indigo-500 dark:text-indigo-400">Portal</span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            {/* Mobile avatar */}
            {user.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.avatar}
                alt={user.name}
                className="h-8 w-8 rounded-xl object-cover border border-slate-200 dark:border-white/10"
              />
            ) : (
              <div className="h-8 w-8 rounded-xl bg-indigo-500/15 flex items-center justify-center">
                <UserCircle className="h-4 w-4 text-indigo-500" />
              </div>
            )}
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="h-10 w-10 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] flex items-center justify-center text-slate-600 dark:text-slate-300"
              aria-label="Toggle sidebar"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-screen flex flex-col border-r border-slate-200 dark:border-white/[0.07] bg-white/95 dark:bg-[#0a1020]/95 backdrop-blur-2xl shadow-xl transition-all duration-300 ease-in-out overflow-hidden",
          isSidebarOpen ? "w-72" : "w-20",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="h-20 px-4 border-b border-slate-100 dark:border-white/[0.06] flex items-center">
          <div className="w-full flex items-center justify-between">
            <Link
              href="/"
              className={cn(
                "flex items-center gap-3 min-w-0 group",
                !isSidebarOpen && "md:mx-auto"
              )}
            >
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  !isSidebarOpen && "md:w-0 md:opacity-0 md:invisible"
                )}
              >
                <div className="font-bold text-xl whitespace-nowrap tracking-tight">
                  Uni<span className="text-indigo-500 dark:text-indigo-400">Portal</span>
                </div>
                <div className="text-[10px] text-slate-500 whitespace-nowrap tracking-[0.2em] uppercase">
                  Management
                </div>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className={cn(
                "hidden md:flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.07]",
                !isSidebarOpen && "md:hidden"
              )}
            >
              <PanelLeftClose size={18} />
            </button>
          </div>
        </div>

        {!isSidebarOpen && (
          <div className="hidden md:flex justify-center py-4">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="h-10 w-10 rounded-xl border border-slate-200 dark:border-white/[0.07] flex items-center justify-center text-slate-400 hover:text-indigo-500"
            >
              <PanelLeftOpen size={18} />
            </button>
          </div>
        )}

        {/* User Profile — avatar from user.avatar */}
        <div
          className={cn(
            "mx-3 mt-4 mb-5 rounded-2xl border border-slate-100 dark:border-white/[0.06] bg-slate-50 dark:bg-white/[0.025] p-3",
            !isSidebarOpen &&
              "md:border-transparent md:bg-transparent md:px-0 md:flex md:justify-center"
          )}
        >
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              {user.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-10 w-10 rounded-xl object-cover border border-slate-200 dark:border-white/[0.08]"
                />
              ) : (
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 border border-slate-200 dark:border-white/[0.08] flex items-center justify-center">
                  <UserCircle className="h-5 w-5 text-slate-500 dark:text-slate-300" />
                </div>
              )}
              <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-white dark:border-[#0a1020]" />
            </div>
            <div
              className={cn(
                "min-w-0 transition-all duration-300",
                !isSidebarOpen && "md:w-0 md:opacity-0 md:overflow-hidden"
              )}
            >
              <p className="text-sm font-medium truncate">{user.name}</p>
              <span className="text-[10px] uppercase tracking-wider text-indigo-500 dark:text-indigo-400 font-semibold">
                {user.role.replace(/_/g, " ")}
              </span>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "px-5 mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-600",
            !isSidebarOpen && "md:hidden"
          )}
        >
          Navigation
        </div>

        <nav className="px-3 space-y-1 flex-1 overflow-y-auto">
          {nav.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={!isSidebarOpen ? item.label : undefined}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium whitespace-nowrap transition-all duration-200",
                  isSidebarOpen ? "justify-start" : "md:justify-center",
                  isActive
                    ? "bg-gradient-to-r from-indigo-500/15 to-purple-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/10"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.045] border border-transparent"
                )}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-0.5 rounded-full bg-gradient-to-b from-indigo-400 to-purple-500" />
                )}
                <span
                  className={cn(
                    "h-8 w-8 rounded-lg flex items-center justify-center shrink-0",
                    isActive
                      ? "bg-indigo-500/15 text-indigo-500 dark:text-indigo-400"
                      : "bg-slate-100 dark:bg-white/[0.025] text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                  )}
                >
                  {item.icon || <ChevronRight size={15} />}
                </span>
                <span
                  className={cn(
                    "transition-all duration-300",
                    !isSidebarOpen && "md:w-0 md:opacity-0 md:overflow-hidden"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 mt-4 border-t border-slate-100 dark:border-white/[0.06]">
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className={cn(
              "group flex items-center gap-3 w-full rounded-xl px-3 py-3 text-sm font-medium text-slate-500 dark:text-slate-400 border border-transparent hover:border-red-500/10 hover:bg-red-50 dark:hover:bg-red-500/[0.07] hover:text-red-600 dark:hover:text-red-300 transition-all",
              !isSidebarOpen && "md:justify-center"
            )}
          >
            <span className="h-8 w-8 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-white/[0.025] group-hover:bg-red-100 dark:group-hover:bg-red-500/10 shrink-0">
              <LogOut size={16} />
            </span>
            <span
              className={cn(
                "transition-all duration-300",
                !isSidebarOpen && "md:w-0 md:opacity-0 md:overflow-hidden"
              )}
            >
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={cn(
          "relative min-h-screen transition-all duration-300",
          isSidebarOpen ? "md:pl-72" : "md:pl-20"
        )}
      >
        {/* Desktop top bar */}
        <header className="hidden md:flex h-20 sticky top-0 z-30 border-b border-slate-200 dark:border-white/[0.06] bg-white/80 dark:bg-[#070b14]/80 backdrop-blur-xl items-center justify-between px-8">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Workspace</p>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold">UniPortal</h2>
                <ChevronRight size={14} className="text-slate-400" />
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {title}
                </span>
              </div>
            </div>
          </div>

          {/* Theme toggle + user avatar */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            {user.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.avatar}
                alt={user.name}
                title={user.name}
                className="h-9 w-9 rounded-xl object-cover border border-indigo-500/20"
              />
            ) : (
              <div
                className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/10 flex items-center justify-center"
                title={user.name}
              >
                <UserCircle className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
              </div>
            )}
          </div>
        </header>

        <main className="relative px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-500 dark:text-indigo-400">
                Dashboard
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {title}
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Manage your academic workspace and stay productive.
            </p>
          </div>
          <div className="relative">{children}</div>
        </main>
      </div>
    </div>
  );
}    