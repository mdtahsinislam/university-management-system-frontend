# UniPortal — University Management System 
![Preview](https://github.com/mdtahsinislam/pet-adoupt-platfrom-client/blob/3f486041a972a4361c2c4f2d061479175ec6638a/project%201.png)

**Steps 1–5 ready starter** for the B7A6 University Management System assignment.

## Features included (Steps 1–5)

1. **Project scaffolding** — Next.js 15 (App Router) + TypeScript + Tailwind CSS
2. **Root layout + Theme system** — Light / Dark toggle on every page (`next-themes`)
3. **Auth foundation** — Email/Password login + Google login placeholder, Zustand auth store, JWT cookie handling
4. **Role-based Dashboard Shell** — Student, Instructor, Admin, Finance dashboards with protected routes
5. **API client + Payment stubs** — Axios instance, interceptors, Stripe + bKash payment API placeholders

## Demo credentials (no backend required)

| Role    | Email                     | Password     |
|---------|---------------------------|--------------|
| Admin   | admin@university.edu      | Admin@123    |
| Student | student@university.edu    | Student@123  |

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Copy env
cp .env.example .env.local

# 3. Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + ThemeProvider
│   ├── page.tsx            # Landing
│   ├── login/              # Email + Google login
│   ├── register/
│   └── dashboard/
│       ├── student/
│       ├── instructor/
│       ├── admin/
│       └── finance/
├── components/
│   ├── layout/DashboardShell.tsx
│   ├── ThemeProvider.tsx
│   ├── ThemeToggle.tsx
│   └── Providers.tsx       # React Query
├── lib/
│   ├── api.ts              # Axios + domain APIs
│   └── utils.ts
├── store/
│   └── authStore.ts        # Zustand + persist
└── types/
    └── index.ts
```

## Roles supported

- `STUDENT`
- `INSTRUCTOR`
- `DEPARTMENT_ADMIN`
- `REGISTRAR`
- `FINANCE`
- `SUPER_ADMIN`

## Next steps (6–12)

See the 12-step plan in the conversation / project docs.

---

Built for the University Management System backend assignment.
