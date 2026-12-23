
//D:\university-management-system-frontend\src\app\admissions\page.tsx
"use client";

import { Navbar } from "@/components/layout/Navbar";
import Link from "next/link";
import { FileText, CheckCircle2, ArrowRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";

const steps = [
  { title: "Create an account", desc: "Register with email or Google as a Student." },
  { title: "Complete profile", desc: "Add personal details, previous education & documents." },
  { title: "Choose program", desc: "Select department and program for the upcoming semester." },
  { title: "Pay application fee", desc: "Secure payment via Stripe or bKash." },
  { title: "Submit & track", desc: "Submit application and track status from your dashboard." },
];

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
            <FileText className="h-7 w-7 text-indigo-500" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Admissions</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Simple online application process. Create an account and apply for the next intake.
          </p>
        </div>

        <div className="space-y-4 mb-12">
          {steps.map((s, i) => (
            <div key={s.title} className="card p-5 flex gap-4">
              <div className="h-10 w-10 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold shrink-0">
                {i + 1}
              </div>
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="card p-6 bg-indigo-50/50 dark:bg-indigo-500/5 border-indigo-200 dark:border-indigo-500/20">
          <h2 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <CheckCircle2 className="text-indigo-500" size={20} />
            Requirements
          </h2>
          <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1.5 mb-6">
            <li>• SSC / HSC or equivalent certificates</li>
            <li>• Passport-size photograph</li>
            <li>• National ID / Birth certificate</li>
            <li>• Application fee (payable via Stripe or bKash)</li>
          </ul>
          <Link href="/register" className="btn-primary inline-flex">
            Start application
            <ArrowRight size={16} />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}