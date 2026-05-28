import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { DataTableDemo } from './_components/data-table-demo'

export const metadata: Metadata = { title: 'DataTable Demo' }

export default function TablePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl space-y-6 px-6 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">DataTable Demo</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Sticky header · Pagination · Page size · Loading · Empty state
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/">← Về trang chủ</Link>
          </Button>
        </div>
        <DataTableDemo />
      </div>
    </div>
  )
}
