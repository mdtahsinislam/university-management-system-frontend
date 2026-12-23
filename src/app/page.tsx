



// //D:\university-management-system-frontend\src\app\page.tsx

// "use client";

// import Link from "next/link";
// import { ThemeToggle } from "@/components/ThemeToggle";
// import {
//   GraduationCap,
//   BookOpen,
//   Users,
//   CreditCard,
//   Shield,
//   ArrowRight,
// } from "lucide-react";

// export default function HomePage() {
//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
//       {/* Header */}
//       <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#070b14]/80 backdrop-blur-xl">
//         <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-2.5">
//             <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
//               <GraduationCap className="h-5 w-5 text-white" />
//             </div>
//             <span className="font-bold text-lg">
//               Uni<span className="text-indigo-500">Portal</span>
//             </span>
//           </div>
//           <div className="flex items-center gap-3">
//             <ThemeToggle />
//             <Link href="/login" className="btn-secondary text-sm py-2">
//               Sign in
//             </Link>
//             <Link href="/register" className="btn-primary text-sm py-2 hidden sm:inline-flex">
//               Get Started
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* Hero */}
//       <section className="max-w-6xl mx-auto px-4 pt-20 pb-16 text-center">
//         <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-600 dark:text-indigo-300 mb-6">
//           <Shield size={14} />
//           University Management System — Starter Ready
//         </div>
//         <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto">
//           Manage your entire{" "}
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
//             university
//           </span>{" "}
//           from one place
//         </h1>
//         <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
//           Students, instructors, courses, enrollment, attendance, exams, fees,
//           and dual payment gateways (Stripe + bKash). Built for the B7A6 backend
//           assignment.
//         </p>
//         <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
//           <Link href="/register" className="btn-primary text-base px-6 py-3">
//             Create account
//             <ArrowRight size={18} />
//           </Link>
//           <Link href="/login" className="btn-secondary text-base px-6 py-3">
//             Sign in
//           </Link>
//         </div>
//       </section>

//       {/* Features */}
//       <section className="max-w-6xl mx-auto px-4 py-16">
//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {[
//             {
//               icon: Users,
//               title: "Multi-role Access",
//               desc: "Student, Instructor, Registrar, Finance, Super Admin",
//             },
//             {
//               icon: BookOpen,
//               title: "Academic Core",
//               desc: "Courses, sections, enrollment, prerequisites, GPA",
//             },
//             {
//               icon: CreditCard,
//               title: "Payments",
//               desc: "Real Stripe + bKash integration for fee collection",
//             },
//             {
//               icon: Shield,
//               title: "Secure Auth",
//               desc: "Email/Password + Google OAuth, JWT, RBAC",
//             },
//           ].map((f) => (
//             <div key={f.title} className="card p-6">
//               <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4">
//                 <f.icon className="h-5 w-5 text-indigo-500" />
//               </div>
//               <h3 className="font-semibold mb-1">{f.title}</h3>
//               <p className="text-sm text-slate-500 dark:text-slate-400">
//                 {f.desc}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       <footer className="border-t border-slate-200 dark:border-white/10 py-8 text-center text-sm text-slate-500">
//         UniPortal · University Management System · Starter Project (Steps 1–5)
//       </footer>
//     </div>
//   );
// }


//D:\university-management-system-frontend\src\app\page.tsx

"use client";

import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import {Footer} from "@/components/layout/Footer";
// import {
//   BookOpen,
//   Users,
//   CreditCard,
//   Shield,
//   ArrowRight,
//   CheckCircle2,
// } from "lucide-react";

import {
  Shield,
  ArrowRight,
  BookOpen,
  Users,
  GraduationCap,
    CreditCard,
     CheckCircle2,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
      <Navbar />

      {/* Hero */}
      {/* D:\university-management-system-frontend\public\images\images.jpg i want to add this image in this section background image show all text and style perfactly in background image*/}
      {/* <section className="max-w-6xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-600 dark:text-indigo-300 mb-6">
          <Shield size={14} />
          University Management System — Starter Ready
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto">
          Manage your entire{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
            university
          </span>{" "}
          from one place
        </h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Students, instructors, courses, enrollment, attendance, exams, fees,
          and dual payment gateways (Stripe + bKash). Built for the B7A6 backend
          assignment.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/register" className="btn-primary text-base px-6 py-3">
            Create account
            <ArrowRight size={18} />
          </Link>
          <Link href="/courses" className="btn-secondary text-base px-6 py-3">
            Browse Courses
          </Link>
        </div>
      </section> */}


{/* Hero Section */}



{/* Hero Section */}
<section className="relative isolate overflow-hidden min-h-[620px] flex items-center justify-center bg-slate-950">

  {/* Full Uncropped Background Image */}
  <img
    src="/images/images.jpg"
    alt="University campus"
    className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-contain object-center"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 -z-10 bg-slate-950/65" />

  {/* Gradient Overlay */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-950/90 via-slate-950/65 to-purple-950/70" />

  {/* Decorative Glow */}
  <div className="absolute -top-32 -left-32 -z-10 h-96 w-96 rounded-full bg-indigo-500/20 blur-[100px]" />
  <div className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-purple-500/20 blur-[100px]" />

  {/* Hero Content */}
  <div className="relative z-10 mx-auto max-w-6xl px-4 py-24 text-center sm:py-28">
    {/* Badge */}
    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white shadow-lg backdrop-blur-md">
      <Shield size={16} className="text-indigo-300" />
      University Management System
      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
      Starter Ready
    </div>

    {/* Heading */}
    <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
      Manage Your Entire{" "}
      <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
        University
      </span>{" "}
      From One Place
    </h1>

    {/* Description */}
    <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
      Simplify academic administration with one powerful platform.
      Manage students, instructors, courses, enrollment, attendance,
      examinations, fees and secure payments through Stripe and bKash.
    </p>

    {/* Buttons */}
    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
      <Link
        href="/register"
        className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-indigo-900/40 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-purple-500/30"
      >
        Create Account
        <ArrowRight
          size={19}
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>

      <Link
        href="/courses"
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-indigo-700"
      >
        <BookOpen size={19} />
        Browse Courses
      </Link>
    </div>

    {/* Feature Highlights */}
    <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 border-t border-white/20 pt-8 sm:grid-cols-4">
      {[
        { icon: Users, label: "Student Management" },
        { icon: GraduationCap, label: "Academic Portal" },
        { icon: BookOpen, label: "Course Management" },
        { icon: Shield, label: "Secure Platform" },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="flex flex-col items-center gap-2 text-center text-white"
          >
            <Icon size={23} className="text-indigo-300" />
            <span className="text-xs font-medium text-slate-200 sm:text-sm">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  </div>
</section>




      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Users,
              title: "Multi-role Access",
              desc: "Student, Instructor, Registrar, Finance, Super Admin",
            },
            {
              icon: BookOpen,
              title: "Academic Core",
              desc: "Courses, sections, enrollment, prerequisites, GPA",
            },
            {
              icon: CreditCard,
              title: "Payments",
              desc: "Real Stripe + bKash integration for fee collection",
            },
            {
              icon: Shield,
              title: "Secure Auth",
              desc: "Email/Password + Google OAuth, JWT, RBAC",
            },
          ].map((f) => (
            <div key={f.title} className="card p-6">
              <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4">
                <f.icon className="h-5 w-5 text-indigo-500" />
              </div>
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick links */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="card p-8 md:p-10">
          <h2 className="text-2xl font-bold mb-6">Explore UniPortal</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { href: "/about", title: "About Us", desc: "Mission, vision & campus" },
              { href: "/courses", title: "Courses", desc: "Browse all programs & courses" },
              { href: "/admissions", title: "Admissions", desc: "How to apply & requirements" },
              { href: "/pricing", title: "Fees & Pricing", desc: "Tuition, payments & scholarships" },
              { href: "/contact", title: "Contact", desc: "Get in touch with us" },
              { href: "/register", title: "Create Account", desc: "Student or staff registration" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-300 dark:hover:border-indigo-500/40 hover:bg-indigo-50/50 dark:hover:bg-indigo-500/5 transition-colors"
              >
                <CheckCircle2 className="h-5 w-5 text-indigo-500 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

     
<Footer />  
      {/* <footer className="border-t border-slate-200 dark:border-white/10 py-8 text-center text-sm text-slate-500">
        UniPortal · University Management System · Starter Project (Steps 1–5)
      </footer> */}
    </div>
  );
}