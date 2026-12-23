// export type UserRole =
//   | "STUDENT"
//   | "INSTRUCTOR"
//   | "DEPARTMENT_ADMIN"
//   | "REGISTRAR"
//   | "FINANCE"
//   | "SUPER_ADMIN";

// export interface User {
//   id: string;
//   name: string;
//   email: string;
//   role: UserRole;
//   avatar?: string | null;
//   studentId?: string | null;
//   departmentId?: string | null;
// }

// export interface AuthResponse {
//   success: boolean;
//   message: string;
//   data?: {
//     user: User;
//     accessToken: string;
//     refreshToken?: string;
//   };
//   errors?: string[];
// }

// export interface ApiResponse<T = unknown> {
//   success: boolean;
//   message: string;
//   data?: T;
//   errors?: string[];
// }




export type UserRole =
  | "STUDENT"
  | "INSTRUCTOR"
  | "DEPARTMENT_ADMIN"
  | "REGISTRAR"
  | "FINANCE"
  | "ADMIN"
  | "SUPER_ADMIN";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string | null;
  phone?: string | null;
  studentId?: string | null;
  departmentId?: string | null;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: User;
    accessToken: string;
    refreshToken?: string;
  };
  errors?: string[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
}