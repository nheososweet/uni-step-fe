# Next.js Template

Project base Next.js với kiến trúc Hybrid chuẩn — shadcn-first UI, feature-first code, đầy đủ data layer. Không cần init lại từ đầu mỗi dự án.

---

## Tech Stack

| | Công nghệ | Phiên bản |
|---|---|---|
| **Framework** | Next.js (App Router) | 16.x |
| **UI** | React | 19.x |
| **Language** | TypeScript | 5.x (strict) |
| **Styling** | Tailwind CSS | 4.x |
| **Components** | shadcn/ui | 4.x |
| **Server State** | TanStack Query | 5.x |
| **HTTP** | Axios | 1.x |
| **Client State** | Zustand | 5.x |
| **Validation** | Zod | 4.x |
| **Forms** | React Hook Form | 7.x |
| **i18n** | next-intl | 4.x |
| **Theme** | next-themes | 0.4.x |
| **Package Manager** | pnpm | 10.x |

---

## Bắt đầu nhanh

```bash
# 1. Clone template
git clone <repo-url> my-project
cd my-project

# 2. Cài dependencies
pnpm install

# 3. Tạo file env
cp .env.local.example .env.local
# Điền NEXT_PUBLIC_API_URL và NEXT_PUBLIC_APP_URL

# 4. Chạy dev server
pnpm dev
```

Mở [http://localhost:3000](http://localhost:3000).

---

## Cấu trúc chính

```
app/
├── (auth)/          # Login, Register
├── (root)/          # Protected pages (Dashboard, Users...)
├── layout.tsx       # Root layout: Providers + i18n + fonts
└── page.tsx         # Landing page

components/
├── ui/              # shadcn/ui — chỉ thêm bằng CLI
├── common/          # DataTable, ThemeToggle, LocaleSwitcher...
└── layouts/         # AppHeader, AppSidebar, AppFooter

features/
└── [feature]/       # Vertical slice: types, schemas, services, hooks, components

i18n/                # next-intl config (cookie-based)
messages/            # vi.json, en.json
```

Xem chi tiết: [ARCHITECTURE.md](ARCHITECTURE.md)

---

## Tính năng có sẵn

### Dark / Light Mode
Toggle ngay trên header. Mặc định theo OS setting. Persistent qua `localStorage`.

### Đa ngôn ngữ (VI / EN)
Switch ngôn ngữ không reload trang, không đổi URL — locale lưu trong cookie `NEXT_LOCALE`.

```typescript
// Server Component
import { getTranslations } from 'next-intl/server'
const t = await getTranslations('common')
t('save') // → "Lưu" hoặc "Save"

// Client Component
import { useTranslations } from 'next-intl'
const t = useTranslations('nav')
```

Thêm translation: chỉnh `messages/vi.json` + `messages/en.json`.

### DataTable
Generic DataTable với sticky header, pagination, loading skeleton, empty state.

```typescript
import { DataTable, type DataTableColumn } from '@/components/common/data-table'

const columns: DataTableColumn<User>[] = [
  { key: 'name', header: 'Tên' },
  { key: 'email', header: 'Email' },
  {
    key: 'status',
    header: 'Trạng thái',
    cell: (row) => <Badge>{row.status}</Badge>,
  },
]

<DataTable
  columns={columns}
  data={users}
  rowKey="id"
  total={total}
  page={page}
  pageSize={pageSize}
  onPageChange={setPage}
  onPageSizeChange={setPageSize}
  isLoading={isLoading}
  maxHeight="520px"
/>
```

Demo: [/table](http://localhost:3000/table)

### Feature Pattern (Vertical Slice)
Mẫu đầy đủ tại `features/users/`:

```
features/users/
├── types.ts                    # User interface
├── schemas/user.schema.ts      # Zod validation
├── services/user.service.ts    # API calls (Axios)
├── hooks/use-users.ts          # TanStack Query
└── components/
    ├── user-table.tsx           # Table với pagination
    └── user-form.tsx            # Form với validation
```

---

## Thêm page mới

```bash
# 1. Tạo page
mkdir app/(root)/products
touch app/(root)/products/page.tsx

# 2. Nếu cần feature logic
mkdir -p features/products/{components,hooks,services,schemas}
```

## Thêm shadcn component

```bash
pnpm dlx shadcn@latest add dialog
pnpm dlx shadcn@latest add date-picker
```

---

## Lệnh thường dùng

```bash
pnpm dev          # Dev server (Turbopack)
pnpm build        # Production build
pnpm start        # Chạy production
npx tsc --noEmit  # Type check
```

---

## Biến môi trường

| Biến | Mô tả |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API URL (vd: `http://localhost:8000/api`) |
| `NEXT_PUBLIC_APP_URL` | App URL (vd: `http://localhost:3000`) |

---

## Lưu ý quan trọng

- **Next.js 16:** `middleware.ts` → `proxy.ts`, export `proxy` thay vì `middleware`
- **Zod v4:** dùng `standardSchemaResolver` thay vì `zodResolver`
- **Auth guard:** đang tắt trong `proxy.ts` — bật lại khi cần (xem ARCHITECTURE.md)
- **`components/ui/`:** không sửa tay — chỉ thêm qua `pnpm dlx shadcn@latest add`
