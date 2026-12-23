



// //D:\university-management-system-frontend\src\app\register\page.tsx

// "use client";

// import { useState, useRef } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { ThemeToggle } from "@/components/ThemeToggle";
// import {
//   GraduationCap,
//   User,
//   Mail,
//   Lock,
//   Phone,
//   Loader2,
//   Camera,
// } from "lucide-react";
// import { authApi, uploadToImgBB } from "@/lib/api";
// import type { UserRole } from "@/types";

// const ROLES: UserRole[] = [
//   "STUDENT",
//   "INSTRUCTOR",
//   "DEPARTMENT_ADMIN",
//   "REGISTRAR",
//   "FINANCE",
//   "ADMIN",
//   "SUPER_ADMIN",
// ];

// export default function RegisterPage() {
//   const router = useRouter();
//   const fileRef = useRef<HTMLInputElement>(null);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirm: "",
//     phone: "",
//     role: "STUDENT" as UserRole,
//   });
//   const [photoFile, setPhotoFile] = useState<File | null>(null);
//   const [photoPreview, setPhotoPreview] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   function onPhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     if (!file.type.startsWith("image/")) {
//       setError("Please select an image file");
//       return;
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       setError("Image must be under 5MB");
//       return;
//     }
//     setPhotoFile(file);
//     setPhotoPreview(URL.createObjectURL(file));
//     setError("");
//   }

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     setError("");

//     if (form.password !== form.confirm) {
//       setError("Passwords do not match");
//       return;
//     }
//     if (form.password.length < 8) {
//       setError("Password must be at least 8 characters");
//       return;
//     }

//     setLoading(true);
//     try {
//       let avatarUrl: string | undefined;

//       if (photoFile) {
//         // 1) Try ImgBB (if NEXT_PUBLIC_IMAGEBB_API set)
//         const uploaded = await uploadToImgBB(photoFile);
//         if (uploaded) {
//           avatarUrl = uploaded;
//         } else {
//           // 2) Fallback: send multipart to backend
//           const fd = new FormData();
//           fd.append("name", form.name);
//           fd.append("email", form.email);
//           fd.append("password", form.password);
//           fd.append("phone", form.phone);
//           fd.append("role", form.role);
//           fd.append("photo", photoFile);
//           await authApi.registerWithPhoto(fd);
//           router.push("/login?registered=1");
//           return;
//         }
//       }

//       await authApi.register({
//         name: form.name,
//         email: form.email,
//         password: form.password,
//         phone: form.phone || undefined,
//         role: form.role,
//         avatar: avatarUrl,
//       });

//       router.push("/login?registered=1");
//     } catch (err: unknown) {
//       const msg =
//         (err as { response?: { data?: { message?: string } } })?.response?.data
//           ?.message || "Registration failed. Backend may not be running.";
//       setError(msg);
//     } finally {
//       setLoading(false);
//     }
//   }

//   function handleGoogleRegister() {
//     // Same as login — Google users get STUDENT by default on backend
//     alert(
//       "Google Sign-up will use /auth/google. New users are created as STUDENT."
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14] px-4 py-10 transition-colors">
//       <div className="absolute top-4 right-4">
//         <ThemeToggle />
//       </div>

//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <div className="inline-flex h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 items-center justify-center shadow-lg shadow-indigo-500/30 mb-4">
//             <GraduationCap className="h-7 w-7 text-white" />
//           </div>
//           <h1 className="text-2xl font-bold">Create account</h1>
//           <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
//             Join UniPortal
//           </p>
//         </div>

//         <div className="card p-6 sm:p-8">
//           <form onSubmit={handleSubmit} className="space-y-4">
//             {error && (
//               <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 text-sm px-4 py-3">
//                 {error}
//               </div>
//             )}

//             {/* Avatar */}
//             <div className="flex flex-col items-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => fileRef.current?.click()}
//                 className="relative h-24 w-24 rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/20 overflow-hidden bg-slate-100 dark:bg-white/5 hover:border-indigo-400 transition-colors"
//               >
//                 {photoPreview ? (
//                   // eslint-disable-next-line @next/next/no-img-element
//                   <img
//                     src={photoPreview}
//                     alt="Preview"
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <span className="flex flex-col items-center justify-center h-full text-slate-400">
//                     <Camera size={22} />
//                     <span className="text-[10px] mt-1">Photo</span>
//                   </span>
//                 )}
//               </button>
//               <input
//                 ref={fileRef}
//                 type="file"
//                 accept="image/*"
//                 className="hidden"
//                 onChange={onPhotoChange}
//               />
//               <p className="text-xs text-slate-500">Profile photo (optional, max 5MB)</p>
//             </div>

//             {/* Name */}
//             <div>
//               <label className="block text-sm font-medium mb-1.5">Full name</label>
//               <div className="relative">
//                 <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
//                 <input
//                   className="input pl-10"
//                   placeholder="Your name"
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block text-sm font-medium mb-1.5">Email</label>
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
//                 <input
//                   type="email"
//                   className="input pl-10"
//                   placeholder="you@university.edu"
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Phone */}
//             <div>
//               <label className="block text-sm font-medium mb-1.5">Phone</label>
//               <div className="relative">
//                 <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
//                 <input
//                   type="tel"
//                   className="input pl-10"
//                   placeholder="+880 1XXX-XXXXXX"
//                   value={form.phone}
//                   onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-sm font-medium mb-1.5">Password</label>
//               <div className="relative">
//                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
//                 <input
//                   type="password"
//                   className="input pl-10"
//                   placeholder="Min 8 characters"
//                   value={form.password}
//                   onChange={(e) => setForm({ ...form, password: e.target.value })}
//                   required
//                   minLength={8}
//                 />
//               </div>
//             </div>

//             {/* Confirm */}
//             <div>
//               <label className="block text-sm font-medium mb-1.5">Confirm password</label>
//               <div className="relative">
//                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
//                 <input
//                   type="password"
//                   className="input pl-10"
//                   placeholder="Repeat password"
//                   value={form.confirm}
//                   onChange={(e) => setForm({ ...form, confirm: e.target.value })}
//                   required
//                   minLength={8}
//                 />
//               </div>
//             </div>

//             {/* Role */}
//             <div>
//               <label className="block text-sm font-medium mb-1.5">Role</label>
//               <select
//                 className="input"
//                 value={form.role}
//                 onChange={(e) =>
//                   setForm({ ...form, role: e.target.value as UserRole })
//                 }
//               >
//                 {ROLES.map((r) => (
//                   <option key={r} value={r}>
//                     {r.replace(/_/g, " ")}
//                   </option>
//                 ))}
//               </select>
//               <p className="text-[11px] text-slate-500 mt-1">
//                 Public signup: prefer STUDENT. Staff roles may be restricted on backend.
//               </p>
//             </div>

//             <button type="submit" disabled={loading} className="btn-primary w-full py-3">
//               {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create account"}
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

          

//           <p className="mt-6 text-center text-sm text-slate-500">
//             Already have an account?{" "}
//             <Link href="/login" className="text-indigo-500 hover:underline font-medium">
//               Sign in
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  GraduationCap,
  User,
  Mail,
  Lock,
  Phone,
  Loader2,
  Camera,
} from "lucide-react";
import { authApi, uploadToImgBB } from "@/lib/api";
import type { UserRole } from "@/types";

/** Shown in dropdown (including restricted) */
const ROLES: UserRole[] = [
  "STUDENT",
  "INSTRUCTOR",
  "DEPARTMENT_ADMIN",
  "REGISTRAR",
  "FINANCE",
  "ADMIN",
  "SUPER_ADMIN",
];

/** Cannot self-register — only login with existing credentials */
const BLOCKED_ROLES: UserRole[] = ["ADMIN", "SUPER_ADMIN"];

export default function RegisterPage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    phone: "",
    role: "STUDENT" as UserRole,
  });
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function onPhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5MB");
      return;
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    // Block public registration as Admin / Super Admin
    if (BLOCKED_ROLES.includes(form.role)) {
      setError(
        "ADMIN and SUPER ADMIN accounts cannot be created from public registration. Please sign in with official credentials."
      );
      return;
    }

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      let avatarUrl: string | undefined;

      if (photoFile) {
        const uploaded = await uploadToImgBB(photoFile);
        if (uploaded) {
          avatarUrl = uploaded;
        } else {
          const fd = new FormData();
          fd.append("name", form.name);
          fd.append("email", form.email);
          fd.append("password", form.password);
          fd.append("phone", form.phone);
          fd.append("role", form.role);
          fd.append("photo", photoFile);
          await authApi.registerWithPhoto(fd);
          router.push("/login?registered=1");
          return;
        }
      }

      await authApi.register({
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone || undefined,
        role: form.role,
        avatar: avatarUrl,
      });

      router.push("/login?registered=1");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Registration failed. Backend may not be running.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14] px-4 py-10 transition-colors">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 items-center justify-center shadow-lg shadow-indigo-500/30 mb-4">
            <GraduationCap className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold">Create account</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Join UniPortal
          </p>
        </div>

        <div className="card p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 text-sm px-4 py-3">
                {error}
              </div>
            )}

            {/* Avatar */}
            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="relative h-24 w-24 rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/20 overflow-hidden bg-slate-100 dark:bg-white/5 hover:border-indigo-400 transition-colors"
              >
                {photoPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photoPreview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="flex flex-col items-center justify-center h-full text-slate-400">
                    <Camera size={22} />
                    <span className="text-[10px] mt-1">Photo</span>
                  </span>
                )}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onPhotoChange}
              />
              <p className="text-xs text-slate-500">
                Profile photo (optional, max 5MB)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Full name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  className="input pl-10"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  className="input pl-10"
                  placeholder="you@university.edu"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="tel"
                  className="input pl-10"
                  placeholder="+880 1XXX-XXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  className="input pl-10"
                  placeholder="Min 8 characters"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                  minLength={8}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">
                Confirm password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  className="input pl-10"
                  placeholder="Repeat password"
                  value={form.confirm}
                  onChange={(e) =>
                    setForm({ ...form, confirm: e.target.value })
                  }
                  required
                  minLength={8}
                />
              </div>
            </div>

            {/* Role — ADMIN / SUPER_ADMIN visible but disabled */}
            <div>
              <label className="block text-sm font-medium mb-1.5">Role</label>
              <select
                className="input"
                value={form.role}
                onChange={(e) => {
                  const role = e.target.value as UserRole;
                  if (BLOCKED_ROLES.includes(role)) {
                    setError(
                      "ADMIN and SUPER ADMIN cannot be selected for public registration. Use Login with official credentials."
                    );
                    setForm((f) => ({ ...f, role: "STUDENT" }));
                    return;
                  }
                  setError("");
                  setForm({ ...form, role });
                }}
              >
                {ROLES.map((r) => (
                  <option
                    key={r}
                    value={r}
                    disabled={BLOCKED_ROLES.includes(r)}
                  >
                    {r.replace(/_/g, " ")}
                    {BLOCKED_ROLES.includes(r) ? " (System Admin login only)" : ""}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1">
                ADMIN &amp; SUPER ADMIN appear in the list but cannot be
                registered here — sign in with official credentials.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Create account"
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

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-indigo-500 hover:underline font-medium"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}