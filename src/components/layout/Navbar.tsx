


// // //Navbar — avatar ক্লিক → dropdown (Attendance)

// // //D:\university-management-system-frontend\src\components\layout\Navbar.tsx
// // "use client";

// // import Link from "next/link";
// // import { usePathname, useRouter } from "next/navigation";
// // import { useEffect, useRef, useState } from "react";
// // import { ThemeToggle } from "@/components/ThemeToggle";
// // import {
// //   GraduationCap,
// //   Menu,
// //   X,
// //   LogOut,
// //   UserCircle,
// //   LayoutDashboard,
// //   ClipboardCheck,
// //   ChevronDown,
// // } from "lucide-react";
// // import { cn } from "@/lib/utils";
// // import { useAuthStore } from "@/store/authStore";

// // const navLinks = [
// //   { href: "/", label: "Home" },
// //   { href: "/about", label: "About" },
// //   { href: "/programs", label: "Programs" },
// //   { href: "/courses", label: "Courses" },
// //   { href: "/admissions", label: "Admissions" },
// //   { href: "/pricing", label: "Tuition Fees " },
// //   { href: "/notices", label: "Notices" },
// //   { href: "/contact", label: "Contact" },
// // ];



// // function dashboardPath(role?: string) {
// //   switch (role) {
// //     case "STUDENT":
// //       return "/dashboard/student";
// //     case "INSTRUCTOR":
// //       return "/dashboard/instructor";
// //     case "DEPARTMENT_ADMIN":
// //       return "/dashboard/department"; // ✅ was admin
// //     case "REGISTRAR":
// //       return "/dashboard/registrar";
// //     case "FINANCE":
// //       return "/dashboard/finance";
// //     case "ADMIN":
// //       return "/dashboard/admin";
// //     case "SUPER_ADMIN":
// //       return "/dashboard/super-admin";
// //     default:
// //       return "/dashboard/student";
// //   }
// // }



// // export function Navbar() {
// //   const pathname = usePathname();
// //   const router = useRouter();
// //   const [mobileOpen, setMobileOpen] = useState(false);
// //   const [menuOpen, setMenuOpen] = useState(false);
// //   const menuRef = useRef<HTMLDivElement>(null);
// //   const { user, isHydrated, logout } = useAuthStore();

// //   function handleLogout() {
// //     logout();
// //     setMobileOpen(false);
// //     setMenuOpen(false);
// //     router.push("/login");
// //   }

// //   const dashHref = dashboardPath(user?.role);
// //   const isStudent = user?.role === "STUDENT";

// //   // Close dropdown on outside click
// //   useEffect(() => {
// //     function onDocClick(e: MouseEvent) {
// //       if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
// //         setMenuOpen(false);
// //       }
// //     }
// //     document.addEventListener("mousedown", onDocClick);
// //     return () => document.removeEventListener("mousedown", onDocClick);
// //   }, []);

// //   return (
// //     <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#070b14]/80 backdrop-blur-xl">
// //       <div className="max-w-7xl mx-auto px-2 h-16 flex items-center justify-between">
// //         <Link href="/" className="flex items-center gap-2.5 shrink-0">
// //           <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
// //             <GraduationCap className="h-5 w-5 text-white" />
// //           </div>
// //           <span className="font-bold text-lg tracking-tight">
// //             Uni<span className="text-indigo-500 dark:text-indigo-400">Portal</span>
// //           </span>
// //         </Link>

// //         <nav className="hidden lg:flex items-center gap-1">
// //           {navLinks.map((link) => {
// //             const isActive =
// //               link.href === "/"
// //                 ? pathname === "/"
// //                 : pathname.startsWith(link.href);
// //             return (
// //               <Link
// //                 key={link.href}
// //                 href={link.href}
// //                 className={cn(
// //                   "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
// //                   isActive
// //                     ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
// //                     : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
// //                 )}
// //               >
// //                 {link.label}
// //               </Link>
// //             );
// //           })}
// //         </nav>

// //         <div className="flex items-center gap-2 sm:gap-3">
// //           <ThemeToggle />

// //           {isHydrated && user ? (
// //             <>
// //               {/* Avatar dropdown */}
// //               <div className="relative" ref={menuRef}>
// //                 <button
// //                   type="button"
// //                   onClick={() => setMenuOpen((v) => !v)}
// //                   className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 pl-1 pr-2 sm:pr-2.5 py-1 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors max-w-[180px]"
// //                 >
// //                   {user.avatar ? (
// //                     // eslint-disable-next-line @next/next/no-img-element
// //                     <img
// //                       src={user.avatar}
// //                       alt={user.name}
// //                       className="h-8 w-8 rounded-full object-cover shrink-0"
// //                     />
// //                   ) : (
// //                     <span className="h-8 w-8 rounded-full bg-indigo-500/15 flex items-center justify-center shrink-0">
// //                       <UserCircle className="h-5 w-5 text-indigo-500" />
// //                     </span>
// //                   )}
// //                   <span className="hidden sm:block text-sm font-medium truncate">
// //                     {user.name}
// //                   </span>
// //                   <ChevronDown
// //                     size={14}
// //                     className={cn(
// //                       "text-slate-400 shrink-0 transition-transform",
// //                       menuOpen && "rotate-180"
// //                     )}
// //                   />
// //                 </button>

// //                 {menuOpen && (
// //                   <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a1020] shadow-xl py-1.5 z-[70]">
// //                     <div className="px-3 py-2 border-b border-slate-100 dark:border-white/5">
// //                       <p className="text-sm font-medium truncate">{user.name}</p>
// //                       <p className="text-xs text-slate-500 truncate">{user.email}</p>
// //                     </div>

// //                     <Link
// //                       href={dashHref}
// //                       onClick={() => setMenuOpen(false)}
// //                       className="flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5"
// //                     >
// //                       <LayoutDashboard size={16} className="text-indigo-500" />
// //                       Dashboard
// //                     </Link>

// //                     {/* Attendance — mainly for students */}
// //                     {(isStudent || true) && (
// //                       <Link
// //                         // href="/dashboard/student/attendance"
// //                         href="/student/attendance"
// //                         onClick={() => setMenuOpen(false)}
// //                         className="flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5"
// //                       >
// //                         <ClipboardCheck size={16} className="text-emerald-500" />
// //                         Attendance
// //                       </Link>
// //                     )}

// //                     <button
// //                       type="button"
// //                       onClick={handleLogout}
// //                       className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
// //                     >
// //                       <LogOut size={16} />
// //                       Sign out
// //                     </button>
// //                   </div>
// //                 )}
// //               </div>

// //               <Link
// //                 href={dashHref}
// //                 className="hidden sm:inline-flex btn-primary text-sm py-2 px-3.5 items-center gap-1.5"
// //               >
// //                 Dashboard
// //               </Link>

// //               <button
// //                 type="button"
// //                 onClick={handleLogout}
// //                 className="hidden sm:inline-flex btn-secondary text-sm py-2 px-3.5 items-center gap-1.5"
// //               >
// //                 <LogOut size={15} />
// //                 Sign out
// //               </button>
// //             </>
// //           ) : (
// //             <>
// //               <Link
// //                 href="/login"
// //                 className="hidden sm:inline-flex btn-secondary text-sm py-2 px-3.5"
// //               >
// //                 Sign in
// //               </Link>
// //               <Link
// //                 href="/register"
// //                 className="hidden sm:inline-flex btn-primary text-sm py-2 px-3.5"
// //               >
// //                 Get Started
// //               </Link>
// //             </>
// //           )}

// //           <button
// //             type="button"
// //             onClick={() => setMobileOpen(!mobileOpen)}
// //             className="lg:hidden h-10 w-10 rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300"
// //             aria-label="Toggle menu"
// //           >
// //             {mobileOpen ? <X size={20} /> : <Menu size={20} />}
// //           </button>
// //         </div>
// //       </div>

// //       {mobileOpen && (
// //         <div className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a1020]">
// //           <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
// //             {navLinks.map((link) => {
// //               const isActive =
// //                 link.href === "/"
// //                   ? pathname === "/"
// //                   : pathname.startsWith(link.href);
// //               return (
// //                 <Link
// //                   key={link.href}
// //                   href={link.href}
// //                   onClick={() => setMobileOpen(false)}
// //                   className={cn(
// //                     "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
// //                     isActive
// //                       ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
// //                       : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5"
// //                   )}
// //                 >
// //                   {link.label}
// //                 </Link>
// //               );
// //             })}

// //             <div className="pt-3 mt-1 border-t border-slate-100 dark:border-white/5 space-y-2">
// //               {isHydrated && user ? (
// //                 <>
// //                   <div className="flex items-center gap-3 px-4 py-2">
// //                     {user.avatar ? (
// //                       // eslint-disable-next-line @next/next/no-img-element
// //                       <img
// //                         src={user.avatar}
// //                         alt={user.name}
// //                         className="h-10 w-10 rounded-full object-cover"
// //                       />
// //                     ) : (
// //                       <span className="h-10 w-10 rounded-full bg-indigo-500/15 flex items-center justify-center">
// //                         <UserCircle className="h-6 w-6 text-indigo-500" />
// //                       </span>
// //                     )}
// //                     <div className="min-w-0">
// //                       <p className="text-sm font-medium truncate">{user.name}</p>
// //                       <p className="text-xs text-slate-500 truncate">{user.email}</p>
// //                     </div>
// //                   </div>
// //                   <Link
// //                     href={dashHref}
// //                     onClick={() => setMobileOpen(false)}
// //                     className="w-full btn-primary text-sm py-2.5 inline-flex items-center justify-center gap-2"
// //                   >
// //                     <LayoutDashboard size={16} />
// //                     Dashboard
// //                   </Link>
// //                   <Link
// //                     // href="/dashboard/student/attendance"
// //                     href="/student/attendance"
// //                     onClick={() => setMobileOpen(false)}
// //                     className="w-full btn-secondary text-sm py-2.5 inline-flex items-center justify-center gap-2"
// //                   >
// //                     <ClipboardCheck size={16} />
// //                     Attendance
// //                   </Link>
                       

// //                   <button
// //                     type="button"
// //                     onClick={handleLogout}
// //                     className="w-full btn-secondary text-sm py-2.5 inline-flex items-center justify-center gap-2"
// //                   >
// //                     <LogOut size={16} />
// //                     Sign out
// //                   </button>
// //                 </>
// //               ) : (
// //                 <div className="flex gap-2">
// //                   <Link
// //                     href="/login"
// //                     onClick={() => setMobileOpen(false)}
// //                     className="flex-1 btn-secondary text-sm py-2.5 text-center"
// //                   >
// //                     Sign in
// //                   </Link>
// //                   <Link
// //                     href="/register"
// //                     onClick={() => setMobileOpen(false)}
// //                     className="flex-1 btn-primary text-sm py-2.5 text-center"
// //                   >
// //                     Get Started
// //                   </Link>
// //                 </div>
// //               )}
// //             </div>
// //           </nav>
// //         </div>
// //       )}
// //     </header>
// //   );
// // }

// //D:\university-management-system-frontend\src\components\layout\Navbar.tsx
// "use client";

// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { useEffect, useRef, useState } from "react";
// import { ThemeToggle } from "@/components/ThemeToggle";
// import { ScientificCalculator } from "@/components/ScientificCalculator";


// import {
//   GraduationCap,
//   Menu,
//   X,
//   LogOut,
//   UserCircle,
//   LayoutDashboard,
//   ClipboardCheck,
//   ChevronDown,
//   Calculator,
//   CalendarDays, // NEW
// } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { useAuthStore } from "@/store/authStore";

// const navLinks = [
//   { href: "/", label: "Home" },
//   { href: "/about", label: "About" },
//   { href: "/programs", label: "Programs" },
//   { href: "/courses", label: "Courses" },
//   { href: "/admissions", label: "Admissions" },
//   { href: "/pricing", label: "Tuition Fees" },
//   { href: "/notices", label: "Notices" },
//   { href: "/contact", label: "Contact" },
// ];

// function dashboardPath(role?: string) {
//   switch (role) {
//     case "STUDENT":
//       return "/dashboard/student";
//     case "INSTRUCTOR":
//       return "/dashboard/instructor";
//     case "DEPARTMENT_ADMIN":
//       return "/dashboard/department";
//     case "REGISTRAR":
//       return "/dashboard/registrar";
//     case "FINANCE":
//       return "/dashboard/finance";
//     case "ADMIN":
//       return "/dashboard/admin";
//     case "SUPER_ADMIN":
//       return "/dashboard/super-admin";
//     default:
//       return "/dashboard/student";
//   }
// }

// export function Navbar() {
//   const pathname = usePathname();
//   const router = useRouter();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [calcOpen, setCalcOpen] = useState(false);
//   const menuRef = useRef<HTMLDivElement>(null);
//   const { user, isHydrated, logout } = useAuthStore();

//   function handleLogout() {
//     logout();
//     setMobileOpen(false);
//     setMenuOpen(false);
//     router.push("/login");
//   }

//   const dashHref = dashboardPath(user?.role);

//   useEffect(() => {
//     function onDocClick(e: MouseEvent) {
//       if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
//         setMenuOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", onDocClick);
//     return () => document.removeEventListener("mousedown", onDocClick);
//   }, []);

//   return (
//     <>
//       <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#070b14]/80 backdrop-blur-xl">
//         <div className="max-w-7xl mx-auto px-2 h-16 flex items-center justify-between">
//           <Link href="/" className="flex items-center gap-2.5 shrink-0">
//             <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
//               <GraduationCap className="h-5 w-5 text-white" />
//             </div>
//             <span className="font-bold text-lg tracking-tight">
//               Uni
//               <span className="text-indigo-500 dark:text-indigo-400">
//                 Portal
//               </span>
//             </span>
//           </Link>

//           <nav className="hidden lg:flex items-center gap-1">
//             {navLinks.map((link) => {
//               const isActive =
//                 link.href === "/"
//                   ? pathname === "/"
//                   : pathname.startsWith(link.href);
//               return (
//                 <Link
//                   key={link.href}
//                   href={link.href}
//                   className={cn(
//                     "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
//                     isActive
//                       ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
//                       : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
//                   )}
//                 >
//                   {link.label}
//                 </Link>
//               );
//             })}
//           </nav>

//           <div className="flex items-center gap-2 sm:gap-3">
//             <ThemeToggle />

//             {isHydrated && user ? (
//               <>
//                 <div className="relative" ref={menuRef}>
//                   <button
//                     type="button"
//                     onClick={() => setMenuOpen((v) => !v)}
//                     className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 pl-1 pr-2 sm:pr-2.5 py-1 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors max-w-[180px]"
//                   >
//                     {user.avatar ? (
//                       // eslint-disable-next-line @next/next/no-img-element
//                       <img
//                         src={user.avatar}
//                         alt={user.name}
//                         className="h-8 w-8 rounded-full object-cover shrink-0"
//                       />
//                     ) : (
//                       <span className="h-8 w-8 rounded-full bg-indigo-500/15 flex items-center justify-center shrink-0">
//                         <UserCircle className="h-5 w-5 text-indigo-500" />
//                       </span>
//                     )}
//                     <span className="hidden sm:block text-sm font-medium truncate">
//                       {user.name}
//                     </span>
//                     <ChevronDown
//                       size={14}
//                       className={cn(
//                         "text-slate-400 shrink-0 transition-transform",
//                         menuOpen && "rotate-180"
//                       )}
//                     />
//                   </button>

//                   {menuOpen && (
//                     <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a1020] shadow-xl py-1.5 z-[70]">
//                       <div className="px-3 py-2 border-b border-slate-100 dark:border-white/5">
//                         <p className="text-sm font-medium truncate">
//                           {user.name}
//                         </p>
//                         <p className="text-xs text-slate-500 truncate">
//                           {user.email}
//                         </p>
//                       </div>

//                       <Link
//                         href={dashHref}
//                         onClick={() => setMenuOpen(false)}
//                         className="flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5"
//                       >
//                         <LayoutDashboard
//                           size={16}
//                           className="text-indigo-500"
//                         />
//                         Dashboard
//                       </Link>

//                       <Link
//                         href="/student/attendance"
//                         onClick={() => setMenuOpen(false)}
//                         className="flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5"
//                       >
//                         <ClipboardCheck
//                           size={16}
//                           className="text-emerald-500"
//                         />
//                         Attendance
//                       </Link>

//                       <button
//                         type="button"
//                         onClick={() => {
//                           setMenuOpen(false);
//                           setCalcOpen(true);
//                         }}
//                         className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5 text-left"
//                       >
//                         <Calculator size={16} className="text-violet-500" />
//                         Calculator
//                       </button>

//                       <button
//                         type="button"
//                         onClick={handleLogout}
//                         className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
//                       >
//                         <LogOut size={16} />
//                         Sign out
//                       </button>
//                     </div>
//                   )}
//                 </div>

//                 <Link
//                   href={dashHref}
//                   className="hidden sm:inline-flex btn-primary text-sm py-2 px-3.5 items-center gap-1.5"
//                 >
//                   Dashboard
//                 </Link>

//                 <button
//                   type="button"
//                   onClick={handleLogout}
//                   className="hidden sm:inline-flex btn-secondary text-sm py-2 px-3.5 items-center gap-1.5"
//                 >
//                   <LogOut size={15} />
//                   Sign out
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link
//                   href="/login"
//                   className="hidden sm:inline-flex btn-secondary text-sm py-2 px-3.5"
//                 >
//                   Sign in
//                 </Link>
//                 <Link
//                   href="/register"
//                   className="hidden sm:inline-flex btn-primary text-sm py-2 px-3.5"
//                 >
//                   Get Started
//                 </Link>
//               </>
//             )}

//             <button
//               type="button"
//               onClick={() => setMobileOpen(!mobileOpen)}
//               className="lg:hidden h-10 w-10 rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300"
//               aria-label="Toggle menu"
//             >
//               {mobileOpen ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>

//         {mobileOpen && (
//           <div className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a1020]">
//             <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
//               {navLinks.map((link) => {
//                 const isActive =
//                   link.href === "/"
//                     ? pathname === "/"
//                     : pathname.startsWith(link.href);
//                 return (
//                   <Link
//                     key={link.href}
//                     href={link.href}
//                     onClick={() => setMobileOpen(false)}
//                     className={cn(
//                       "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
//                       isActive
//                         ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
//                         : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5"
//                     )}
//                   >
//                     {link.label}
//                   </Link>
//                 );
//               })}

//               <div className="pt-3 mt-1 border-t border-slate-100 dark:border-white/5 space-y-2">
//                 {isHydrated && user ? (
//                   <>
//                     <div className="flex items-center gap-3 px-4 py-2">
//                       {user.avatar ? (
//                         // eslint-disable-next-line @next/next/no-img-element
//                         <img
//                           src={user.avatar}
//                           alt={user.name}
//                           className="h-10 w-10 rounded-full object-cover"
//                         />
//                       ) : (
//                         <span className="h-10 w-10 rounded-full bg-indigo-500/15 flex items-center justify-center">
//                           <UserCircle className="h-6 w-6 text-indigo-500" />
//                         </span>
//                       )}
//                       <div className="min-w-0">
//                         <p className="text-sm font-medium truncate">
//                           {user.name}
//                         </p>
//                         <p className="text-xs text-slate-500 truncate">
//                           {user.email}
//                         </p>
//                       </div>
//                     </div>
//                     <Link
//                       href={dashHref}
//                       onClick={() => setMobileOpen(false)}
//                       className="w-full btn-primary text-sm py-2.5 inline-flex items-center justify-center gap-2"
//                     >
//                       <LayoutDashboard size={16} />
//                       Dashboard
//                     </Link>
//                     <Link
//                       href="/student/attendance"
//                       onClick={() => setMobileOpen(false)}
//                       className="w-full btn-secondary text-sm py-2.5 inline-flex items-center justify-center gap-2"
//                     >
//                       <ClipboardCheck size={16} />
//                       Attendance
//                     </Link>
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setMobileOpen(false);
//                         setCalcOpen(true);
//                       }}
//                       className="w-full btn-secondary text-sm py-2.5 inline-flex items-center justify-center gap-2"
//                     >
//                       <Calculator size={16} />
//                       Calculator
//                     </button>
//                                  <Link
//   href="/calendar"
//   onClick={() => setMenuOpen(false)}
//   className="flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5"
// >
//   <CalendarDays
//     size={16}
//     className="text-indigo-500"
//   />
//   Calendar
// </Link>


//                     <button
//                       type="button"
//                       onClick={handleLogout}
//                       className="w-full btn-secondary text-sm py-2.5 inline-flex items-center justify-center gap-2"
//                     >
//                       <LogOut size={16} />
//                       Sign out
//                     </button>
//                   </>
//                 ) : (
//                   <div className="flex gap-2">
//                     <Link
//                       href="/login"
//                       onClick={() => setMobileOpen(false)}
//                       className="flex-1 btn-secondary text-sm py-2.5 text-center"
//                     >
//                       Sign in
//                     </Link>
//                     <Link
//                       href="/register"
//                       onClick={() => setMobileOpen(false)}
//                       className="flex-1 btn-primary text-sm py-2.5 text-center"
//                     >
//                       Get Started
//                     </Link>
//                   </div>
//                 )}
//               </div>
//             </nav>
//           </div>
//         )}
//       </header>

//       <ScientificCalculator
//         open={calcOpen}
//         onClose={() => setCalcOpen(false)}
//       />
//     </>
//   );
// }



"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { ScientificCalculator } from "@/components/ScientificCalculator";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";

import {
  GraduationCap,
  Menu,
  X,
  LogOut,
  UserCircle,
  LayoutDashboard,
  ClipboardCheck,
  ChevronDown,
  Calculator,
  CalendarDays,
} from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/courses", label: "Courses" },
  { href: "/admissions", label: "Admissions" },
  { href: "/pricing", label: "Tuition Fees" },
  { href: "/notices", label: "Notices" },
  { href: "/contact", label: "Contact" },
];

function dashboardPath(role?: string) {
  switch (role) {
    case "STUDENT":
      return "/dashboard/student";
    case "INSTRUCTOR":
      return "/dashboard/instructor";
    case "DEPARTMENT_ADMIN":
      return "/dashboard/department";
    case "REGISTRAR":
      return "/dashboard/registrar";
    case "FINANCE":
      return "/dashboard/finance";
    case "ADMIN":
      return "/dashboard/admin";
    case "SUPER_ADMIN":
      return "/dashboard/super-admin";
    default:
      return "/dashboard/student";
  }
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  const { user, isHydrated, logout } = useAuthStore();

  function handleLogout() {
    logout();
    setMobileOpen(false);
    setMenuOpen(false);
    router.push("/login");
  }

  const dashHref = dashboardPath(user?.role);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", onDocClick);

    return () => {
      document.removeEventListener("mousedown", onDocClick);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#070b14]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-2 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>

            <span className="font-bold text-lg tracking-tight">
              Uni
              <span className="text-indigo-500 dark:text-indigo-400">
                Portal
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">

            <ThemeToggle />

            {isHydrated && user ? (
              <>
                {/* User Dropdown */}
                <div className="relative" ref={menuRef}>
                  <button
                    type="button"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-expanded={menuOpen}
                    className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 pl-1 pr-2 sm:pr-2.5 py-1 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors max-w-[180px]"
                  >
                    {user.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-8 w-8 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <span className="h-8 w-8 rounded-full bg-indigo-500/15 flex items-center justify-center shrink-0">
                        <UserCircle className="h-5 w-5 text-indigo-500" />
                      </span>
                    )}

                    <span className="hidden sm:block text-sm font-medium truncate">
                      {user.name}
                    </span>

                    <ChevronDown
                      size={14}
                      className={cn(
                        "text-slate-400 shrink-0 transition-transform",
                        menuOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {menuOpen && (
                    <div className="absolute right-0 mt-2 w-60 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a1020] shadow-xl py-1.5 z-[70]">

                      {/* User Information */}
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-white/5">
                        <p className="text-sm font-medium truncate">
                          {user.name}
                        </p>

                        <p className="text-xs text-slate-500 truncate">
                          {user.email}
                        </p>
                      </div>

                      {/* Dashboard */}
                      <Link
                        href={dashHref}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5"
                      >
                        <LayoutDashboard
                          size={16}
                          className="text-indigo-500"
                        />
                        Dashboard
                      </Link>

                      {/* Attendance */}
                      <Link
                        href="/student/attendance"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5"
                      >
                        <ClipboardCheck
                          size={16}
                          className="text-emerald-500"
                        />
                        Attendance
                      </Link>

                      {/* Calendar - NEW */}
                      {/* <Link
                        href="/calendar"
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5",
                          pathname.startsWith("/calendar") &&
                            "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                        )}
                      >
                        <CalendarDays
                          size={16}
                          className="text-indigo-500"
                        />
                        Calendar
                      </Link> */}

                      {/* Calculator */}
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          setCalcOpen(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5 text-left"
                      >
                        <Calculator
                          size={16}
                          className="text-violet-500"
                        />
                        Calculator
                      </button>

                      {/* Sign Out */}
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                      >
                        <LogOut size={16} />
                        Sign out
                      </button>
                    </div>
                  )}
                </div>

                {/* Dashboard Button */}
                <Link
                  href={dashHref}
                  className="hidden sm:inline-flex btn-primary text-sm py-2 px-3.5 items-center gap-1.5"
                >
                  Dashboard
                </Link>

                {/* Sign Out Button */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="hidden sm:inline-flex btn-secondary text-sm py-2 px-3.5 items-center gap-1.5"
                >
                  <LogOut size={15} />
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden sm:inline-flex btn-secondary text-sm py-2 px-3.5"
                >
                  Sign in
                </Link>

                <Link
                  href="/register"
                  className="hidden sm:inline-flex btn-primary text-sm py-2 px-3.5"
                >
                  Get Started
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden h-10 w-10 rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a1020]">
            <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">

              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                      isActive
                        ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3 mt-1 border-t border-slate-100 dark:border-white/5 space-y-2">

                {isHydrated && user ? (
                  <>
                    {/* Mobile User Information */}
                    <div className="flex items-center gap-3 px-4 py-2">
                      {user.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <span className="h-10 w-10 rounded-full bg-indigo-500/15 flex items-center justify-center">
                          <UserCircle className="h-6 w-6 text-indigo-500" />
                        </span>
                      )}

                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    {/* Dashboard */}
                    <Link
                      href={dashHref}
                      onClick={() => setMobileOpen(false)}
                      className="w-full btn-primary text-sm py-2.5 inline-flex items-center justify-center gap-2"
                    >
                      <LayoutDashboard size={16} />
                      Dashboard
                    </Link>

                    {/* Attendance */}
                    <Link
                      href="/student/attendance"
                      onClick={() => setMobileOpen(false)}
                      className="w-full btn-secondary text-sm py-2.5 inline-flex items-center justify-center gap-2"
                    >
                      <ClipboardCheck size={16} />
                      Attendance
                    </Link>

                    {/* Calendar */}
                    {/* <Link
                      href="/calendar"
                      onClick={() => setMobileOpen(false)}
                      className="w-full btn-secondary text-sm py-2.5 inline-flex items-center justify-center gap-2"
                    >
                      <CalendarDays size={16} />
                      Calendar
                    </Link> */}

                    {/* Calculator */}
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        setCalcOpen(true);
                      }}
                      className="w-full btn-secondary text-sm py-2.5 inline-flex items-center justify-center gap-2"
                    >
                      <Calculator size={16} />
                      Calculator
                    </button>

                    {/* Sign Out */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full btn-secondary text-sm py-2.5 inline-flex items-center justify-center gap-2 text-red-600"
                    >
                      <LogOut size={16} />
                      Sign out
                    </button>
                  </>
                ) : (
                  <div className="flex gap-2">
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 btn-secondary text-sm py-2.5 text-center"
                    >
                      Sign in
                    </Link>

                    <Link
                      href="/register"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 btn-primary text-sm py-2.5 text-center"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Scientific Calculator */}
      <ScientificCalculator
        open={calcOpen}
        onClose={() => setCalcOpen(false)}
      />
    </>
  );
}
