


// // //D:\university-management-system-frontend\src\lib\api.ts

// // import axios from "axios";
// // import Cookies from "js-cookie";



// // const API_BASE_URL =
// //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";


// // export const api = axios.create({
// //   baseURL: API_BASE_URL,
// //   headers: {
// //     "Content-Type": "application/json",
// //   },
// //   withCredentials: true,
// // });

// // api.interceptors.request.use((config) => {
// //   const token = Cookies.get("accessToken");
// //   if (token) {
// //     config.headers.Authorization = `Bearer ${token}`;
// //   }
// //   return config;
// // });

// // api.interceptors.response.use(
// //   (response) => response,
// //   (error) => {
// //     if (error.response?.status === 401) {
// //       Cookies.remove("accessToken");
// //       if (typeof window !== "undefined") {
// //         window.location.href = "/login";
// //       }
// //     }
// //     return Promise.reject(error);
// //   }
// // );

// // export const authApi = {
// //   login: (data: { email: string; password: string }) =>
// //     api.post("/auth/login", data),

// //   register: (data: {
// //     name: string;
// //     email: string;
// //     password: string;
// //     phone?: string;
// //     role?: string;
// //     avatar?: string;
// //   }) => api.post("/auth/register", data),

// //   /** Multipart register (name, email, password, phone, role, photo file) */
// //   registerWithPhoto: (formData: FormData) =>
// //     api.post("/auth/register", formData, {
// //       headers: { "Content-Type": "multipart/form-data" },
// //     }),

// //   googleLogin: (idToken: string) =>
// //     api.post("/auth/google", { idToken }),

// //   me: () => api.get("/auth/me"),
// //   logout: () => api.post("/auth/logout"),
// // };

// // export const studentApi = {
// //   list: (params?: Record<string, unknown>) =>
// //     api.get("/students", { params }),
// //   get: (id: string) => api.get(`/students/${id}`),
// // };

// // export const courseApi = {
// //   list: (params?: Record<string, unknown>) =>
// //     api.get("/courses", { params }),
// // };

// // export const paymentApi = {
// //   createStripeSession: (data: { amount: number; feeId: string }) =>
// //     api.post("/payments/stripe/create-session", data),
// //   createBkashPayment: (data: { amount: number; feeId: string }) =>
// //     api.post("/payments/bkash/create", data),
// //   verify: (paymentId: string) => api.get(`/payments/${paymentId}`),
// // };

// // /** Optional: ImgBB upload from frontend (use public key only) */
// // export async function uploadToImgBB(file: File): Promise<string | null> {
// //   const key = process.env.NEXT_PUBLIC_IMAGEBB_API;
// //   if (!key) return null;
// //   const body = new FormData();
// //   body.append("image", file);
// //   const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
// //     method: "POST",
// //     body,
// //   });
// //   const json = await res.json();
// //   return json?.data?.url ?? null;
// // }

// //D:\university-management-system-frontend\src\lib\api.ts

// import axios from "axios";
// import Cookies from "js-cookie";

// const API_BASE_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

// export const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
//   withCredentials: true,
// });

// api.interceptors.request.use((config) => {
//   const token = Cookies.get("accessToken");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       Cookies.remove("accessToken");
//       if (typeof window !== "undefined") {
//         window.location.href = "/login";
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// export const authApi = {
//   login: (data: { email: string; password: string }) =>
//     api.post("/auth/login", data),

//   register: (data: {
//     name: string;
//     email: string;
//     password: string;
//     phone?: string;
//     role?: string;
//     avatar?: string;
//   }) => api.post("/auth/register", data),

//   registerWithPhoto: (formData: FormData) =>
//     api.post("/auth/register", formData, {
//       headers: { "Content-Type": "multipart/form-data" },
//     }),

//   googleLogin: (idToken: string) =>
//     api.post("/auth/google", { idToken }),

//   me: () => api.get("/auth/me"),
//   logout: () => api.post("/auth/logout"),
// };

// export const studentApi = {
//   list: (params?: Record<string, unknown>) =>
//     api.get("/students", { params }),
//   get: (id: string) => api.get(`/students/${id}`),
// };

// export const courseApi = {
//   list: (params?: Record<string, unknown>) =>
//     api.get("/courses", { params }),
// };

// export const paymentApi = {
//   createStripeSession: (data: { amount: number; feeId: string }) =>
//     api.post("/payments/stripe/create-session", data),
//   createBkashPayment: (data: { amount: number; feeId: string }) =>
//     api.post("/payments/bkash/create", data),
//   verify: (paymentId: string) => api.get(`/payments/${paymentId}`),
// };

// /** Attendance */
// export const attendanceApi = {
//   markPresent: (data: {
//     email: string;
//     studentId: string;
//     date: string;
//     status?: "PRESENT" | "ABSENT";
//   }) => api.post("/attendance", data),

//   myList: () => api.get("/attendance"),
// };

// /** ImgBB upload (optional) */
// export async function uploadToImgBB(file: File): Promise<string | null> {
//   const key = process.env.NEXT_PUBLIC_IMAGEBB_API;
//   if (!key) return null;
//   const body = new FormData();
//   body.append("image", file);
//   const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
//     method: "POST",
//     body,
//   });
//   const json = await res.json();
//   return json?.data?.url ?? null;
// }


//D:\university-management-system-frontend\src\lib\api.ts

import axios from "axios";
import Cookies from "js-cookie";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = Cookies.get("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove("accessToken");
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (data: { email: string; password: string }) =>
    api.post("/auth/login", data),

  register: (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role?: string;
    avatar?: string;
  }) => api.post("/auth/register", data),

  registerWithPhoto: (formData: FormData) =>
    api.post("/auth/register", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  googleLogin: (idToken: string) =>
    api.post("/auth/google", { idToken }),

  me: () => api.get("/auth/me"),
  logout: () => api.post("/auth/logout"),
};

export const studentApi = {
  list: (params?: Record<string, unknown>) =>
    api.get("/students", { params }),
  get: (id: string) => api.get(`/students/${id}`),
};

export const courseApi = {
  list: (params?: Record<string, unknown>) =>
    api.get("/courses", { params }),
};

export const paymentApi = {
  createStripeSession: (data: { amount: number; feeId: string }) =>
    api.post("/payments/stripe/create-session", data),
  createBkashPayment: (data: { amount: number; feeId: string }) =>
    api.post("/payments/bkash/create", data),
  verify: (paymentId: string) => api.get(`/payments/${paymentId}`),
};

/** Attendance */
export const attendanceApi = {
  markPresent: (data: {
    email: string;
    studentId: string;
    date: string;
    status?: "PRESENT" | "ABSENT";
  }) => api.post("/attendance", data),

  myList: () => api.get("/attendance"),
};

/** Enrollment */
export const enrollmentApi = {
  create: (data: {
    email: string;
    studentId: string;
    courseCode: string;
    courseTitle?: string;
    date: string;
  }) => api.post("/enrollments", data),

  myList: () => api.get("/enrollments"),
};

/** ImgBB upload (optional) */
export async function uploadToImgBB(file: File): Promise<string | null> {
  const key = process.env.NEXT_PUBLIC_IMAGEBB_API;
  if (!key) return null;
  const body = new FormData();
  body.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
    method: "POST",
    body,
  });
  const json = await res.json();
  return json?.data?.url ?? null;
}