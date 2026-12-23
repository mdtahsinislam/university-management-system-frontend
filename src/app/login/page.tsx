



// //D:\university-management-system-frontend\src\app\login\page.tsx
// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useAuthStore } from "@/store/authStore";
// import { authApi } from "@/lib/api";
// import { ThemeToggle } from "@/components/ThemeToggle";
// import { GraduationCap, Mail, Lock, Loader2 } from "lucide-react";
// import type { UserRole } from "@/types";

// declare global {
//   interface Window {
//     google?: {
//       accounts: {
//         id: {
//           initialize: (cfg: Record<string, unknown>) => void;
//           renderButton: (el: HTMLElement, cfg: Record<string, unknown>) => void;
//           prompt: () => void;
//         };
//       };
//     };
//   }
// }

// export default function LoginPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const setAuth = useAuthStore((s) => s.setAuth);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [info, setInfo] = useState("");


 



//   const roleRedirect: Partial<Record<UserRole, string>> = {
//   STUDENT: "/dashboard/student",
//   INSTRUCTOR: "/dashboard/instructor",
//   DEPARTMENT_ADMIN: "/dashboard/department", // ✅
//   REGISTRAR: "/dashboard/registrar",
//   FINANCE: "/dashboard/finance",
//   ADMIN: "/dashboard/admin",
//   SUPER_ADMIN: "/dashboard/super-admin",
// };


//   useEffect(() => {
//     if (searchParams.get("registered") === "1") {
//       setInfo("Account created. Please sign in.");
//     }
//   }, [searchParams]);

//   // Google Identity Services
//   useEffect(() => {
//     const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
//     if (!clientId) return;

//     const script = document.createElement("script");
//     script.src = "https://accounts.google.com/gsi/client";
//     script.async = true;
//     script.onload = () => {
//       if (!window.google) return;
//       window.google.accounts.id.initialize({
//         client_id: clientId,
//         callback: async (response: { credential: string }) => {
//           setLoading(true);
//           setError("");
//           try {
//             const res = await authApi.googleLogin(response.credential);
//             const { user, accessToken } = res.data.data;
//             setAuth(user, accessToken);
//             // router.push(roleRedirect[user.role as UserRole] || "/dashboard/student");
//              router.push(roleRedirect[user.role as UserRole] || "/");
//           } catch {
//             // Demo fallback when backend not ready
//             setAuth(
//               {
//                 id: "google-demo",
//                 name: "Google User",
//                 email: "google.user@gmail.com",
//                 role: "STUDENT",
//                 avatar: null,
//               },
//               "demo-google-token"
//             );
//             // router.push("/dashboard/student");
//              router.push("/");
//           } finally {
//             setLoading(false);
//           }
//         },
//       });
//       const btn = document.getElementById("google-btn");
//       if (btn) {
//         window.google.accounts.id.renderButton(btn, {
//           theme: "outline",
//           size: "large",
//           width: 320,
//           text: "continue_with",
//         });
//       }
//     };
//     document.body.appendChild(script);
//     return () => {
//       script.remove();
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     try {
//       if (email === "admin@university.edu" && password === "Admin@123") {
//         setAuth(
//           {
//             id: "demo-admin",
//             name: "Super Admin",
//             email,
//             role: "SUPER_ADMIN",
//             avatar: null,
//           },
//           "demo-token"
//         );
//         // router.push("/dashboard/admin");
//          router.push("/");
//         return;
//       }
//       if (email === "student@university.edu" && password === "Student@123") {
//         setAuth(
//           {
//             id: "demo-student",
//             name: "Demo Student",
//             email,
//             role: "STUDENT",
//             studentId: "2024-001",
//             avatar: null,
//           },
//           "demo-token"
//         );
//         //router.push("/dashboard/student");
//           router.push("/");
//         return;
//       }

//       const res = await authApi.login({ email, password });
//       const { user, accessToken } = res.data.data;
//       setAuth(user, accessToken);
//       //router.push(roleRedirect[user.role as UserRole] || "/dashboard/student");
//         router.push(roleRedirect[user.role as UserRole] || "/");
//     } catch (err: unknown) {
//       const msg =
//         (err as { response?: { data?: { message?: string } } })?.response?.data
//           ?.message || "Invalid credentials or server unavailable";
//       setError(msg);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14] px-4 transition-colors">
//       <div className="absolute top-4 right-4">
//         <ThemeToggle />
//       </div>
//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <div className="inline-flex h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 items-center justify-center shadow-lg shadow-indigo-500/30 mb-4">
//             <GraduationCap className="h-7 w-7 text-white" />
//           </div>
//           <h1 className="text-2xl font-bold">Welcome back</h1>
//           <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
//             Sign in to UniPortal
//           </p>
//         </div>

//         <div className="card p-6 sm:p-8">
//           <form onSubmit={handleSubmit} className="space-y-4">
//             {info && (
//               <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-sm px-4 py-3">
//                 {info}
//               </div>
//             )}
//             {error && (
//               <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 text-sm px-4 py-3">
//                 {error}
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-medium mb-1.5">Email</label>
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
//                 <input
//                   type="email"
//                   className="input pl-10"
//                   placeholder="you@university.edu"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-1.5">Password</label>
//               <div className="relative">
//                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
//                 <input
//                   type="password"
//                   className="input pl-10"
//                   placeholder="••••••••"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                 />
//               </div>
//             </div>

//             <button type="submit" disabled={loading} className="btn-primary w-full py-3">
//               {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign in"}
//             </button>
//           </form>

//           <div className="relative my-6">
//             <div className="absolute inset-0 flex items-center">
//               <div className="w-full border-t border-slate-200 dark:border-white/10" />
//             </div>
//             <div className="relative flex justify-center text-xs uppercase">
//               <span className="bg-white dark:bg-[#0a1020] px-2 text-slate-400">
//                 Or continue with
//               </span>
//             </div>
//           </div>

//           {/* Google GIS button mounts here */}
//           <div className="flex justify-center min-h-[44px]" id="google-btn" />

//           <p className="mt-6 text-center text-sm text-slate-500">
//             Don&apos;t have an account?{" "}
//             <Link href="/register" className="text-indigo-500 hover:underline font-medium">
//               Register
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/lib/api";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GraduationCap, Mail, Lock, Loader2 } from "lucide-react";
import type { UserRole } from "@/types";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (cfg: Record<string, unknown>) => void;
          renderButton: (el: HTMLElement, cfg: Record<string, unknown>) => void;
          prompt: () => void;
        };
      };
    };
  }
}

// Main login form
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const roleRedirect: Partial<Record<UserRole, string>> = {
    STUDENT: "/dashboard/student",
    INSTRUCTOR: "/dashboard/instructor",
    DEPARTMENT_ADMIN: "/dashboard/department",
    REGISTRAR: "/dashboard/registrar",
    FINANCE: "/dashboard/finance",
    ADMIN: "/dashboard/admin",
    SUPER_ADMIN: "/dashboard/super-admin",
  };

  useEffect(() => {
    if (searchParams.get("registered") === "1") {
      setInfo("Account created. Please sign in.");
    }
  }, [searchParams]);

  // Google Identity Services
  useEffect(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) return;

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;

    script.onload = () => {
      if (!window.google) return;

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response: { credential: string }) => {
          setLoading(true);
          setError("");

          try {
            const res = await authApi.googleLogin(response.credential);
            const { user, accessToken } = res.data.data;

            setAuth(user, accessToken);
            router.push(roleRedirect[user.role as UserRole] || "/");
          } catch {
            // Demo fallback when backend is unavailable
            setAuth(
              {
                id: "google-demo",
                name: "Google User",
                email: "google.user@gmail.com",
                role: "STUDENT",
                avatar: null,
              },
              "demo-google-token"
            );

            router.push("/");
          } finally {
            setLoading(false);
          }
        },
      });

      const btn = document.getElementById("google-btn");

      if (btn) {
        window.google.accounts.id.renderButton(btn, {
          theme: "outline",
          size: "large",
          width: 320,
          text: "continue_with",
        });
      }
    };

    document.body.appendChild(script);

    return () => {
      script.remove();
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Demo Admin Login
      if (
        email === "admin@university.edu" &&
        password === "Admin@123"
      ) {
        setAuth(
          {
            id: "demo-admin",
            name: "Super Admin",
            email,
            role: "SUPER_ADMIN",
            avatar: null,
          },
          "demo-token"
        );

        router.push("/");
        return;
      }

      // Demo Student Login
      if (
        email === "student@university.edu" &&
        password === "Student@123"
      ) {
        setAuth(
          {
            id: "demo-student",
            name: "Demo Student",
            email,
            role: "STUDENT",
            studentId: "2024-001",
            avatar: null,
          },
          "demo-token"
        );

        router.push("/");
        return;
      }

      // Normal API Login
      const res = await authApi.login({ email, password });
      const { user, accessToken } = res.data.data;

      setAuth(user, accessToken);

      router.push(roleRedirect[user.role as UserRole] || "/");
    } catch (err: unknown) {
      const msg =
        (err as {
          response?: {
            data?: {
              message?: string;
            };
          };
        })?.response?.data?.message ||
        "Invalid credentials or server unavailable";

      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14] px-4 transition-colors">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 items-center justify-center shadow-lg shadow-indigo-500/30 mb-4">
            <GraduationCap className="h-7 w-7 text-white" />
          </div>

          <h1 className="text-2xl font-bold">
            Welcome back
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Sign in to UniPortal
          </p>
        </div>

        <div className="card p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {info && (
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-sm px-4 py-3">
                {info}
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 text-sm px-4 py-3">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-1.5">
                Email
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />

                <input
                  type="email"
                  className="input pl-10"
                  placeholder="you@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />

                <input
                  type="password"
                  className="input pl-10"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-white/10" />
            </div>

            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-[#0a1020] px-2 text-slate-400">
                Or continue with
              </span>
            </div>
          </div>

          {/* Google GIS button mounts here */}
          <div
            className="flex justify-center min-h-[44px]"
            id="google-btn"
          />

          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}

            <Link
              href="/register"
              className="text-indigo-500 hover:underline font-medium"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

// Suspense wrapper for useSearchParams()
export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14]">
          <div className="text-sm text-slate-500">
            Loading login page...
          </div>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}

