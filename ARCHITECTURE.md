# Kiến trúc dự án Next.js Template

> Tài liệu này mô tả toàn bộ kiến trúc, công nghệ, quy ước và cách vận hành dự án.
> Dành cho: **Agent AI** (đọc để hiểu context trước khi làm việc) và **Developer mới** (onboard nhanh).

---

## Tổng quan

**Loại dự án:** Next.js Template — project base dùng chung, không cần init lại mỗi lần.

**Mục tiêu:**
- Cung cấp kiến trúc chuẩn, nhất quán, dễ maintain
- Giảm thời gian setup khi bắt đầu dự án mới
- Đủ linh hoạt để scale từ nhỏ đến lớn

---

## Tech Stack

| Công nghệ | Phiên bản | Vai trò |
|---|---|---|
| **Next.js** | 16.x | Framework chính (App Router) |
| **React** | 19.x | UI library |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.x | Styling |
| **shadcn/ui** | 4.x | UI component library |
| **TanStack Query** | 5.x | Server state management |
| **Axios** | 1.x | HTTP client |
| **Zustand** | 5.x | Client state management |
| **Zod** | 4.x | Schema validation |
| **React Hook Form** | 7.x | Form handling |
| **next-intl** | 4.x | Đa ngôn ngữ (cookie-based, không đổi URL) |
| **next-themes** | 0.4.x | Dark / Light / System mode |
| **pnpm** | 10.x | Package manager |

> **Lưu ý Next.js 16:** `middleware.ts` đã đổi tên thành `proxy.ts`, export function là `proxy` thay vì `middleware`.

---

## Cấu trúc thư mục

```
nextjs-template/
│
├── app/                              # Next.js App Router
│   ├── (auth)/                       # Route group: Chưa đăng nhập
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (root)/                       # Route group: Đã đăng nhập
│   │   ├── layout.tsx                # Layout: Header + Sidebar + Footer
│   │   ├── dashboard/page.tsx
│   │   └── [tên-page]/
│   │       ├── page.tsx              # Thin page: chỉ import và render
│   │       └── _components/          # Component đơn giản, CHỈ dùng cho page này
│   ├── globals.css                   # Global styles + Tailwind + shadcn tokens
│   ├── layout.tsx                    # Root layout: Providers + NextIntlClientProvider + fonts
│   └── page.tsx                      # Trang chủ (/)
│
├── components/                       # Shared UI components
│   ├── ui/                           # shadcn/ui — KHÔNG sửa tay, thêm bằng CLI
│   ├── common/                       # Shadcn-extended: tái sử dụng nhiều nơi
│   │   ├── data-table/               # DataTable generic với sticky header + pagination
│   │   │   ├── data-table.tsx
│   │   │   ├── data-table-pagination.tsx
│   │   │   └── index.ts
│   │   ├── theme-toggle.tsx          # Dark/Light toggle button
│   │   ├── locale-switcher.tsx       # VI/EN switcher (cookie-based)
│   │   ├── loading-spinner.tsx
│   │   ├── confirm-modal.tsx
│   │   └── error-boundary.tsx
│   └── layouts/                      # Layout toàn app
│       ├── app-header.tsx            # Header với ThemeToggle + LocaleSwitcher
│       ├── app-sidebar.tsx
│       └── app-footer.tsx
│
├── features/                         # Feature modules — logic theo domain
│   └── [tên-feature]/                # Ví dụ: auth, users, products
│       ├── components/               # UI phức tạp, có hook/query bên trong
│       ├── hooks/                    # useQuery / useMutation wrappers
│       ├── services/                 # Axios API calls (pure functions)
│       ├── schemas/                  # Zod schemas: validation form + API
│       └── types.ts                  # Types riêng của feature
│
├── hooks/                            # Custom hooks dùng chung toàn app
│   ├── use-debounce.ts
│   ├── use-media-query.ts
│   └── use-local-storage.ts
│
├── i18n/                             # Cấu hình đa ngôn ngữ
│   ├── routing.ts                    # Danh sách locales + defaultLocale
│   └── request.ts                    # getRequestConfig: đọc locale từ cookie NEXT_LOCALE
│
├── messages/                         # Translation files
│   ├── vi.json                       # Tiếng Việt (default)
│   └── en.json                       # Tiếng Anh
│
├── lib/                              # Core utilities
│   ├── utils.ts                      # cn() + helpers
│   ├── axios.ts                      # Axios instance + interceptors
│   └── query-client.ts               # TanStack Query client config
│
├── providers/                        # React Context Providers
│   ├── query-provider.tsx
│   ├── theme-provider.tsx
│   └── index.tsx                     # Barrel: <Providers> gộp QueryProvider + ThemeProvider
│
├── stores/                           # Zustand stores
│   └── auth-store.ts                 # Auth: user, token, isAuthenticated
│
├── types/                            # TypeScript types toàn cục
│   ├── api.ts                        # ApiResponse<T>, PaginatedResponse<T>, ApiError
│   └── index.ts                      # Re-exports
│
├── config/                           # Constants & environment
│   ├── env.ts                        # Zod-validated env vars (throw ngay nếu thiếu)
│   ├── routes.ts                     # Route path constants: ROUTES.LOGIN, ...
│   └── site.ts                       # App name, metadata
│
├── proxy.ts                          # Auth guard + i18n middleware (Next.js 16)
└── .env.local.example                # Template biến môi trường
```

---

## Quy tắc đặt Component (Quan trọng)

> Đây là quy tắc cốt lõi của kiến trúc Hybrid. Phải tuân thủ để codebase nhất quán.

### 4 tầng UI

| Tier | Thư mục | Mô tả | Khi nào dùng |
|---|---|---|---|
| **1** | `components/ui/` | shadcn/ui chính thống | Primitives: Button, Input, Dialog... |
| **2** | `components/common/` | Shadcn-extended, dùng nhiều nơi | DataTable, ConfirmModal, ThemeToggle |
| **3** | `features/[f]/components/` | Feature UI có hooks/query | UserTable (dùng useUsers), UserForm |
| **4** | `app/(root)/[page]/_components/` | UI đơn giản, chỉ 1 page | PageHeader, EmptyState của page đó |

### Rule of thumb

```
Có useQuery/useMutation bên trong  →  features/[f]/components/
Chỉ nhận props và render            →  _components/ (co-locate với page)
Dùng ở 2 trang trở lên             →  components/common/
shadcn primitive                    →  components/ui/ (thêm bằng CLI)
```

### Workflow thêm shadcn component

```bash
pnpm dlx shadcn@latest add <component-name>
```

Tham khảo components nâng cao: [shadcnstudio.com](https://shadcnstudio.com) → copy pattern về `components/common/`.

---

## Data Flow

```
Component
  └── hook (features/[f]/hooks/use-xxx.ts)
        └── useQuery/useMutation (TanStack Query)
              └── service (features/[f]/services/xxx.service.ts)
                    └── api.get/post/... (lib/axios.ts)
                          └── HTTP request → Backend API
```

**Ví dụ cụ thể:**

```typescript
// 1. Service — pure function, không biết về React
// features/users/services/user.service.ts
export const userService = {
  getAll: (params?: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<User>>>('/users', { params }),
}

// 2. Hook — wrap service vào useQuery
// features/users/hooks/use-users.ts
export function useUsers(params?: PaginationParams) {
  return useQuery({
    queryKey: ['users', params],
    queryFn: () => userService.getAll(params),
  })
}

// 3. Component — dùng hook
// features/users/components/user-table.tsx
'use client'
export function UserTable() {
  const { data, isLoading } = useUsers()
  // render...
}

// 4. Page — thin, chỉ import
// app/(root)/users/page.tsx
import { UserTable } from '@/features/users/components/user-table'
import { UsersPageHeader } from './_components/users-page-header'
```

---

## State Management

| Loại state | Công nghệ | Ví dụ |
|---|---|---|
| **Server state** (data từ API) | TanStack Query | Danh sách users, chi tiết sản phẩm |
| **Client state** (global) | Zustand | User đăng nhập, token |
| **Form state** | React Hook Form | Form tạo/sửa, validation |
| **URL state** | `useSearchParams` | Filter, pagination, tab active |
| **Local UI state** | `useState` | Modal open/close, toggle |

**Nguyên tắc:** URL state > TanStack Query > Zustand > useState. Tránh dùng Zustand cho server data.

---

## Form Pattern (React Hook Form + Zod v4)

> **Lưu ý Zod v4:** `zodResolver` không tương thích. Dùng `standardSchemaResolver` từ `@hookform/resolvers/standard-schema`.

```typescript
// 1. Zod schema — features/users/schemas/user.schema.ts
export const createUserSchema = z.object({
  name: z.string().min(2, 'Tên phải có ít nhất 2 ký tự'),
  email: z.string().email('Email không hợp lệ'),
})
export type CreateUserInput = z.infer<typeof createUserSchema>

// 2. Form component — features/users/components/user-form.tsx
'use client'
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema'

const form = useForm<CreateUserInput>({
  resolver: standardSchemaResolver(createUserSchema), // KHÔNG dùng zodResolver
})
```

---

## i18n — Đa ngôn ngữ

**Cơ chế:** Cookie-based, không thay đổi URL. Switch ngôn ngữ gọi `router.refresh()` — re-render Server Components mà không navigate.

```
Cookie: NEXT_LOCALE=vi|en  →  getRequestConfig đọc cookie  →  load messages/[locale].json
```

**Cấu hình:** `i18n/routing.ts`
```typescript
export const routing = defineRouting({
  locales: ['vi', 'en'],
  defaultLocale: 'vi',
  localePrefix: 'as-needed',
})
```

**Dùng trong Server Component:**
```typescript
import { getTranslations } from 'next-intl/server'
const t = await getTranslations('common')
t('save') // → "Lưu" hoặc "Save"
```

**Dùng trong Client Component:**
```typescript
'use client'
import { useTranslations } from 'next-intl'
const t = useTranslations('nav')
t('dashboard') // → "Dashboard"
```

**Thêm namespace mới:** thêm key vào `messages/vi.json` và `messages/en.json`, dùng ngay không cần config thêm.

---

## Dark / Light Mode

**Cơ chế:** `next-themes` với `attribute="class"`. Toggle qua `ThemeToggle` component trong header.

```typescript
// Dùng trong Client Component
import { useTheme } from 'next-themes'
const { theme, setTheme } = useTheme()
setTheme('dark' | 'light' | 'system')
```

Mặc định: `defaultTheme="system"` — theo OS setting của user.

---

## Conventions

### Naming

| Loại | Convention | Ví dụ |
|---|---|---|
| Files/Folders | kebab-case | `use-debounce.ts`, `user-table.tsx` |
| Components | PascalCase | `UserTable`, `ConfirmModal` |
| Hooks | camelCase + `use` prefix | `useUsers`, `useDebounce` |
| Services | camelCase + `Service` suffix | `userService`, `authService` |
| Stores | camelCase + `Store` suffix | `useAuthStore` |
| Constants | SCREAMING_SNAKE_CASE | `ROUTES.LOGIN`, `AUTH_REDIRECT` |
| Types/Interfaces | PascalCase | `ApiResponse<T>`, `User` |

### Import alias

Luôn dùng `@/` prefix:

```typescript
import { api } from '@/lib/axios'
import { useUsers } from '@/features/users/hooks/use-users'
import { routing } from '@/i18n/routing'
```

### Server vs Client Component

```typescript
// Mặc định là Server Component — không cần khai báo
export default function UserPage() { ... }

// Chỉ thêm 'use client' khi dùng: useState / useEffect / event handlers /
// browser APIs / TanStack Query hooks / useTheme / useTranslations
'use client'
export function UserTable() { ... }
```

---

## Môi trường

```bash
cp .env.local.example .env.local
```

| Biến | Mô tả | Bắt buộc |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | URL của backend API | ✅ |
| `NEXT_PUBLIC_APP_URL` | URL của app | ✅ |

Biến được validate bằng Zod khi app khởi động — throw ngay nếu thiếu.

---

## Auth Guard (proxy.ts)

File `proxy.ts` thay thế `middleware.ts` trong Next.js 16. Hiện tại **tắt** (base template).

**Bật lại:**
```typescript
// proxy.ts
import { routing } from './i18n/routing'
import { PUBLIC_ROUTES, AUTH_REDIRECT, UNAUTH_REDIRECT } from './config/routes'

export function proxy(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value
  const path = request.nextUrl.pathname
  const isPublic = PUBLIC_ROUTES.includes(path)

  if (!token && !isPublic) return NextResponse.redirect(new URL(UNAUTH_REDIRECT, request.url))
  if (token && isPublic)  return NextResponse.redirect(new URL(AUTH_REDIRECT, request.url))
  return NextResponse.next()
}
```

---

## Các lệnh thường dùng

```bash
pnpm dev                              # Dev server
pnpm build                            # Production build
pnpm start                            # Chạy production build
npx tsc --noEmit                      # Type check

pnpm dlx shadcn@latest add <name>     # Thêm shadcn component
pnpm add <package>                    # Cài runtime package
pnpm add -D <package>                 # Cài dev package
```

---

## Thêm feature mới — Checklist

```
[ ] features/[name]/types.ts
[ ] features/[name]/schemas/[name].schema.ts
[ ] features/[name]/services/[name].service.ts
[ ] features/[name]/hooks/use-[name].ts
[ ] features/[name]/components/[name]-table.tsx
[ ] app/(root)/[name]/page.tsx
[ ] app/(root)/[name]/_components/  (nếu cần)
[ ] config/routes.ts  → thêm route constant
[ ] components/layouts/app-sidebar.tsx  → thêm nav item
[ ] messages/vi.json + messages/en.json  → thêm translations
```
