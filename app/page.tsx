import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { ROUTES } from '@/config/routes'

const techStack = [
  {
    category: 'Framework',
    items: [
      { name: 'Next.js 16', desc: 'App Router, RSC, Proxy (Middleware)' },
      { name: 'React 19', desc: 'Server & Client Components' },
      { name: 'TypeScript 5', desc: 'Strict mode' },
    ],
  },
  {
    category: 'UI & Styling',
    items: [
      { name: 'Tailwind CSS v4', desc: 'OKLch color system, CSS vars' },
      { name: 'shadcn/ui', desc: 'Radix UI primitives, shadcn-first' },
      { name: 'Lucide React', desc: 'Icon library' },
      { name: 'next-themes', desc: 'Dark / Light mode' },
    ],
  },
  {
    category: 'Data & State',
    items: [
      { name: 'TanStack Query v5', desc: 'Server state, caching, mutations' },
      { name: 'Axios', desc: 'HTTP client + interceptors' },
      { name: 'Zustand v5', desc: 'Client state (auth, UI)' },
    ],
  },
  {
    category: 'Forms & Validation',
    items: [
      { name: 'React Hook Form v7', desc: 'Performant form handling' },
      { name: 'Zod v4', desc: 'Runtime schema validation' },
      { name: '@hookform/resolvers', desc: 'Standard Schema bridge' },
    ],
  },
  {
    category: 'Tooling',
    items: [
      { name: 'pnpm', desc: 'Fast, disk-efficient package manager' },
      { name: 'ESLint 9', desc: 'Next.js + TypeScript rules' },
      { name: 'Turbopack', desc: 'Next-gen bundler (build & dev)' },
    ],
  },
  {
    category: 'i18n & Theme',
    items: [
      { name: 'next-intl v4', desc: 'Cookie-based locale, vi/en messages' },
      { name: 'next-themes', desc: 'Dark / Light / System mode' },
    ],
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="flex flex-col items-center justify-center gap-6 px-6 py-24 text-center">
        <div className="space-y-3">
          <Badge variant="secondary" className="text-xs">Next.js Template · 2026</Badge>
          <h1 className="text-5xl font-bold tracking-tight">Nheo So Sweet</h1>
          <p className="text-xl text-muted-foreground">Fullstack Developer</p>
        </div>
        <p className="max-w-lg text-muted-foreground leading-relaxed">
          Project base Next.js với kiến trúc Hybrid chuẩn — shadcn-first UI, feature-first code,
          đầy đủ data layer. Không cần init lại từ đầu mỗi dự án.
        </p>
        <div className="flex gap-3">
          <Button asChild>
            <Link href={ROUTES.DASHBOARD}>Vào Dashboard</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/table">Xem DataTable Demo</Link>
          </Button>
        </div>
      </section>

      <Separator />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold">Tech Stack</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Những công nghệ được tích hợp sẵn trong template này
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map((group) => (
            <Card key={group.category}>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  {group.category}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold">Kiến trúc Hybrid</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            4 tầng component rõ ràng — biết ngay đặt code ở đâu
          </p>
        </div>
        <div className="space-y-3">
          {[
            { tier: 'Tier 1', path: 'components/ui/', desc: 'shadcn/ui chính thống — thêm bằng CLI, không sửa tay', variant: 'default' as const },
            { tier: 'Tier 2', path: 'components/common/', desc: 'shadcn-extended — DataTable, ConfirmModal, ErrorBoundary', variant: 'secondary' as const },
            { tier: 'Tier 3', path: 'features/[name]/components/', desc: 'Feature UI phức tạp — có useQuery/useMutation bên trong', variant: 'outline' as const },
            { tier: 'Tier 4', path: 'app/(root)/[page]/_components/', desc: 'Co-located — UI đơn giản, chỉ dùng cho 1 page', variant: 'outline' as const },
          ].map((item) => (
            <div key={item.tier} className="flex items-start gap-4 rounded-lg border p-4">
              <Badge variant={item.variant} className="mt-0.5 shrink-0">{item.tier}</Badge>
              <div>
                <code className="text-sm font-mono text-foreground">{item.path}</code>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
