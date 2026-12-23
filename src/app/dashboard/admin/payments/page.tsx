//D:\university-management-system-frontend\src\app\dashboard\admin\payments\page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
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
  Loader2,
  Search,
  RefreshCw,
  CreditCard,
  Smartphone,
  CheckCircle2,
  XCircle,
  Clock,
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

type PaymentRow = {
  id: string;
  planName: string;
  amount: number;
  currency: string;
  period?: string | null;
  method: string;
  status: string;
  paidAt?: string | null;
  createdAt: string;
  bkashTrxId?: string | null;
  stripeSessionId?: string | null;
  stripePaymentId?: string | null;
  user?: {
    id: string;
    name: string;
    email: string;
    studentId?: string | null;
    role?: string;
  } | null;
};

function StatusBadge({ status }: { status: string }) {
  const s = (status || "").toLowerCase();
  if (s === "completed") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
        <CheckCircle2 size={12} /> Completed
      </span>
    );
  }
  if (s === "pending") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border bg-amber-500/10 text-amber-600 border-amber-500/20">
        <Clock size={12} /> Pending
      </span>
    );
  }
  if (s === "failed" || s === "cancelled") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border bg-red-500/10 text-red-600 border-red-500/20">
        <XCircle size={12} /> {status}
      </span>
    );
  }
  return (
    <span className="text-[11px] font-semibold uppercase text-slate-500">
      {status || "—"}
    </span>
  );
}

function formatMoney(amount: number, currency?: string) {
  const cur = (currency || "BDT").toUpperCase();
  if (cur === "USD") return `$${Number(amount).toLocaleString()}`;
  return `৳${Number(amount).toLocaleString()}`;
}

export default function AdminPaymentsPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<PaymentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [methodFilter, setMethodFilter] = useState("ALL");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/v1/payments", {
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
        cache: "no-store",
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || json.message || "Failed to load payments");
        setRows([]);
        return;
      }
      setRows(json.data || []);
    } catch {
      setError("Network error");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessToken]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== "ALL" && r.status?.toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      if (methodFilter !== "ALL" && r.method?.toLowerCase() !== methodFilter.toLowerCase()) {
        return false;
      }
      if (!s) return true;
      return (
        r.planName?.toLowerCase().includes(s) ||
        r.user?.name?.toLowerCase().includes(s) ||
        r.user?.email?.toLowerCase().includes(s) ||
        r.user?.studentId?.toLowerCase().includes(s) ||
        r.bkashTrxId?.toLowerCase().includes(s) ||
        r.stripeSessionId?.toLowerCase().includes(s) ||
        r.id?.toLowerCase().includes(s)
      );
    });
  }, [rows, q, statusFilter, methodFilter]);

  const totals = useMemo(() => {
    const completed = rows.filter((r) => r.status?.toLowerCase() === "completed");
    const sum = completed.reduce((acc, r) => acc + (Number(r.amount) || 0), 0);
    return {
      all: rows.length,
      completed: completed.length,
      pending: rows.filter((r) => r.status?.toLowerCase() === "pending").length,
      amount: sum,
    };
  }, [rows]);

  return (
    <DashboardShell
      title="Payments"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <p className="text-sm text-slate-500 mb-4">
        All users payment history · {rows.length} records
        {filtered.length !== rows.length ? ` · showing ${filtered.length}` : ""}
      </p>

      {/* Summary cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-4 bg-white dark:bg-white/[0.03]">
          <p className="text-xs text-slate-500">Total payments</p>
          <p className="text-2xl font-bold mt-1">{totals.all}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-4 bg-white dark:bg-white/[0.03]">
          <p className="text-xs text-slate-500">Completed</p>
          <p className="text-2xl font-bold mt-1 text-emerald-600">{totals.completed}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-4 bg-white dark:bg-white/[0.03]">
          <p className="text-xs text-slate-500">Pending</p>
          <p className="text-2xl font-bold mt-1 text-amber-600">{totals.pending}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-4 bg-white dark:bg-white/[0.03]">
          <p className="text-xs text-slate-500">Completed amount</p>
          <p className="text-2xl font-bold mt-1">৳{totals.amount.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-3 mb-4 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            className="input pl-10"
            placeholder="Search name, email, plan, trx…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select
          className="input max-w-[160px]"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          className="input max-w-[160px]"
          value={methodFilter}
          onChange={(e) => setMethodFilter(e.target.value)}
        >
          <option value="ALL">All methods</option>
          <option value="stripe">Stripe</option>
          <option value="bkash">bKash</option>
        </select>
        <button
          type="button"
          onClick={() => load()}
          className="btn-secondary inline-flex items-center gap-2 text-sm"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      {error && <p className="mb-3 text-sm text-red-500">{error}</p>}

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[1100px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Txn / Session</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-slate-500"
                  >
                    No payments found.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-sm">
                        {p.user?.name || "—"}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {p.user?.email || "—"}
                      </p>
                      {p.user?.studentId && (
                        <p className="text-[11px] font-mono text-slate-400">
                          ID: {p.user.studentId}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium max-w-[180px] truncate">
                        {p.planName}
                      </p>
                      {p.period && (
                        <p className="text-[11px] text-slate-500">{p.period}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 font-semibold whitespace-nowrap">
                      {formatMoney(p.amount, p.currency)}
                    </td>
                    <td className="px-4 py-3">
                      {p.method?.toLowerCase() === "bkash" ? (
                        <span className="inline-flex items-center gap-1 text-xs text-[#E2136E]">
                          <Smartphone size={14} /> bKash
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-indigo-600">
                          <CreditCard size={14} /> Stripe
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {new Date(p.paidAt || p.createdAt).toLocaleString("en-GB")}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-slate-400 max-w-[140px] truncate">
                      {p.bkashTrxId ||
                        p.stripePaymentId ||
                        (p.stripeSessionId
                          ? p.stripeSessionId.slice(0, 16) + "…"
                          : p.id.slice(0, 10))}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}