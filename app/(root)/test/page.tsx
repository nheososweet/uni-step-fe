import type { Metadata } from 'next'
import { DataTableDemo } from './_components/data-table-demo'

export const metadata: Metadata = { title: 'DataTable Demo' }

export default function TestPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">DataTable Demo</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Test sticky header, pagination, page size, loading state và empty state.
        </p>
      </div>
      <DataTableDemo />
    </div>
  )
}
