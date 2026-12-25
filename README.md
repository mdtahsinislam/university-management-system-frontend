# 🎓 UniPortal — University Management System 
![Preview](public/images/liveWebsite.png)
# 🌐 Live Site Link: https://university-management-system-fronte-eta.vercel.app/


# 🎓 UniPortal — University Management System

> A full-stack **University Management System** for students, faculty, and administrative staff — courses, enrollment, attendance, exams & results, tuition fees, dual payment gateways (**Stripe + bKash**), notices, and role-based dashboards.

**Live Demo:** [https://university-management-system-fronte-eta.vercel.app](https://university-management-system-fronte-eta.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)

---

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|--------|----------|
| Student | `student1@gmail.com` |10245487  |
| Instructor | `instructor1@gmail.com` |10245487  |
| Department Admin | `department_admin1@gmail.com` | 10245487 |
| Registrar | `registrar1@gmail.com` | 10245487 |
| Finance | `finance1@gmail.com` | 10245487 |
| Admin | `admin_uni_portal1@gmail.com` | 10245487 |
| Super Admin | `super_admin_uni_portal1@gmail.com` |10245487 |
| Super Admin | `super_admin_uni_portal2@gmail.com` | 10245487 |

---

## ✨ Features

### Public
- Modern landing page, programs, courses, admissions & pricing
- Notices board with PDF support
- Contact form
- Google Sign-In (GIS)
- Scientific calculator & calendar utilities

### Student
- Dashboard overview
- Course browse & enrollment
- Attendance marking
- Results & transcript (PDF-ready)
- Fees & payment history
- Pay tuition via **Stripe** or **bKash**

### Instructor
- Assigned courses & sections
- Student lists
- Attendance tools
- **Marks entry** (Mid / Final / Assignment / CT / Class)
- Auto grade & grade-point calculation

### Department Admin
- Department courses, faculty & students
- Sections & enrollment overview
- Results & notices

### Registrar
- Enrollment control
- Academic records & transcripts support

### Finance
- Payment ledger (Stripe + bKash)
- Invoices, student fees, refunds & reports

### Admin
- Full user management (roles, delete)
- Students, instructors, departments, courses, programs
- Enrollment & results overview
- Payments, notices, contact inbox

### Super Admin
- Everything Admin can do
- Manage **ADMIN** accounts
- System flags & audit-style overview
- Highest privilege control center

---

## 👥 Roles

| Role | Dashboard |
|------|-----------|
| `STUDENT` | `/dashboard/student` |
| `INSTRUCTOR` | `/dashboard/instructor` |
| `DEPARTMENT_ADMIN` | `/dashboard/department` |
| `REGISTRAR` | `/dashboard/registrar` |
| `FINANCE` | `/dashboard/finance` |
| `ADMIN` | `/dashboard/admin` |
| `SUPER_ADMIN` | `/dashboard/super-admin` |

> **Note:** `ADMIN` and `SUPER_ADMIN` **cannot** be created via public registration. Use official credentials to sign in.

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|--------|----------|
| Student | `student1@gmail.com` |  |
| Instructor | `instructor1@gmail.com` |  |
| Department Admin | `department_admin1@gmail.com` |  |
| Registrar | `registrar1@gmail.com` |  |
| Finance | `finance1@gmail.com` |  |
| Admin | `admin_uni_portal1@gmail.com` |  |
| Super Admin | `super_admin_uni_portal1@gmail.com` | |
| Super Admin | `super_admin_uni_portal2@gmail.com` |  |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | **Next.js 15** (App Router) |
| Language | **TypeScript** |
| UI | **Tailwind CSS**, Lucide Icons |
| Auth | JWT + Google Identity Services |
| ORM | **Prisma** |
| Database | **PostgreSQL** (Prisma Data Platform) |
| Payments | **Stripe** Checkout + **bKash** Tokenized (sandbox) |
| Upload | ImgBB (avatars / assets) |
| Deploy | **Vercel** |

---

## 📁 Project Structure (high level)

```
src/
├── app/
│   ├── api/v1/                 # REST API routes
│   ├── dashboard/              # Role-based dashboards
│   ├── payment/                # Stripe / bKash flows
│   ├── login/ register/
│   ├── courses/ programs/ pricing/ notices/
│   └── ...
├── components/
│   ├── layout/                 # Navbar, Footer, DashboardShell
│   └── ...
├── lib/                        # prisma, auth, stripe, bkash helpers
└── store/                      # Zustand auth store
prisma/
└── schema.prisma
```



## 🚀 Getting Started

### Prerequisites

* Node.js 18+
* npm
* PostgreSQL database (or Prisma-hosted Postgres)


## 💳 Payments

| Gateway | Use case |
| :--- | :--- |
| **Stripe** | Card payments (test mode supported) |


Flow:

1. Select plan on **Pricing**
2. Choose **Pay with Stripe** 
3. Complete checkout → success/cancel pages → payment stored in DB


## 📊 Marks & grading

Instructors enter:

| Component | Max |
| :--- | ---: |
| Midterm | 20 |
| Final | 50 |
| Assignment | 10 |
| CT | 10 |
| Class | 10 |
| **Total** | **100** |

Grades (A+ → F) and grade points are calculated automatically and shown on student **Results** / **Transcript**.


## 👤 Author

**Md Tahsin Islam Chowdhury**  
UniPortal — University Management System
**Email: mdtahsinislam334@gmail.com**  

**Live:** 🌐 [university-management-system-fronte-eta.vercel.app](https://university-management-system-fronte-eta.vercel.app)
