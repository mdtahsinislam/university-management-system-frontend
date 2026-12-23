
//D:\university-management-system-frontend\src\app\about\page.tsx
"use client";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { GraduationCap, Target, Eye, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
            <GraduationCap className="h-7 w-7 text-indigo-500" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">About UniPortal</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            A modern University Management System designed for students, faculty and administrators.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          <div className="card p-6">
            <Target className="h-8 w-8 text-indigo-500 mb-3" />
            <h2 className="font-semibold text-lg mb-2">Our Mission</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Simplify academic operations — enrollment, attendance, exams, fees and payments —
              through a secure, role-based platform with real payment gateways.
            </p>
          </div>
          <div className="card p-6">
            <Eye className="h-8 w-8 text-indigo-500 mb-3" />
            <h2 className="font-semibold text-lg mb-2">Our Vision</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Become the go-to open backend reference for university systems with clean APIs,
              strong auth, and production-ready payment flows (Stripe + bKash).
            </p>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <Users className="h-6 w-6 text-indigo-500" />
            <h2 className="font-semibold text-lg">Who uses UniPortal?</h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li>• <strong>Students</strong> — enroll, view results, pay fees</li>
            <li>• <strong>Instructors</strong> — manage sections, attendance, exams</li>
            <li>• <strong>Registrar / Department Admin</strong> — courses, programs, schedules</li>
            <li>• <strong>Finance</strong> — invoices, payments, reports</li>
            <li>• <strong>Super Admin</strong> — full system control</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}