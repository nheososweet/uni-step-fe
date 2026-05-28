'use client'

import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DataTable, type DataTableColumn } from '@/components/common/data-table'

interface Order {
  id: string
  orderId: string
  customer: string
  email: string
  product: string
  amount: number
  status: 'paid' | 'pending' | 'failed' | 'refunded'
  date: string
}

const STATUS_MAP: Record<Order['status'], { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  paid:     { label: 'Đã thanh toán', variant: 'default' },
  pending:  { label: 'Chờ xử lý',    variant: 'secondary' },
  failed:   { label: 'Thất bại',      variant: 'destructive' },
  refunded: { label: 'Hoàn tiền',     variant: 'outline' },
}

const STATUSES: Order['status'][] = ['paid', 'pending', 'failed', 'refunded']
const PRODUCTS = ['Next.js Pro', 'React Kit', 'TypeScript Bundle', 'Tailwind Pack', 'shadcn Studio', 'TanStack Suite']
const CUSTOMERS = ['Nguyễn Văn An', 'Trần Thị Bình', 'Lê Minh Châu', 'Phạm Đức Dũng', 'Hoàng Thị Em', 'Vũ Văn Phúc', 'Đặng Thị Giang', 'Bùi Minh Hải']

const ALL_ORDERS: Order[] = Array.from({ length: 87 }, (_, i) => {
  const customer = CUSTOMERS[i % CUSTOMERS.length]
  const firstName = customer.split(' ').pop()!.toLowerCase()
  return {
    id: String(i + 1),
    orderId: `ORD-${String(i + 1).padStart(4, '0')}`,
    customer,
    email: `${firstName}${i + 1}@example.com`,
    product: PRODUCTS[i % PRODUCTS.length],
    amount: ((i * 137 + 100) % 490 + 100) * 1000,
    status: STATUSES[i % STATUSES.length],
    date: new Date(2026, 0, (i % 28) + 1).toLocaleDateString('vi-VN'),
  }
})

const columns: DataTableColumn<Order>[] = [
  { key: 'orderId',  header: 'Mã đơn',     className: 'font-mono text-xs w-[110px]' },
  { key: 'customer', header: 'Khách hàng',  className: 'font-medium' },
  { key: 'email',    header: 'Email',        className: 'text-muted-foreground text-sm' },
  { key: 'product',  header: 'Sản phẩm' },
  {
    key: 'amount',
    header: 'Số tiền',
    className: 'text-right tabular-nums',
    headerClassName: 'text-right',
    cell: (row) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(row.amount),
  },
  {
    key: 'status',
    header: 'Trạng thái',
    cell: (row) => {
      const s = STATUS_MAP[row.status]
      return <Badge variant={s.variant}>{s.label}</Badge>
    },
  },
  { key: 'date', header: 'Ngày', className: 'text-sm text-muted-foreground whitespace-nowrap' },
]

export function DataTableDemo() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [isLoading, setIsLoading] = useState(false)

  const paginatedData = useMemo(
    () => ALL_ORDERS.slice((page - 1) * pageSize, page * pageSize),
    [page, pageSize],
  )

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Kiểm tra trạng thái</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => { setIsLoading(true); setTimeout(() => setIsLoading(false), 1500) }}>
            Giả lập Loading (1.5s)
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPage(1); setPageSize(10) }}>
            Reset pagination
          </Button>
        </CardContent>
      </Card>
      <DataTable
        columns={columns}
        data={paginatedData}
        rowKey="id"
        isLoading={isLoading}
        total={ALL_ORDERS.length}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(size) => { setPageSize(size); setPage(1) }}
        maxHeight="520px"
      />
      <p className="text-xs text-muted-foreground text-right">
        Tổng {ALL_ORDERS.length} đơn · Trang {page}/{Math.ceil(ALL_ORDERS.length / pageSize)} · {pageSize} dòng/trang
      </p>
    </div>
  )
}
