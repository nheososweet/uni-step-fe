'use client'

import { type ReactNode } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { DataTablePagination } from './data-table-pagination'

export interface DataTableColumn<T> {
  key: string
  header: string
  cell?: (row: T) => ReactNode
  className?: string
  headerClassName?: string
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  data: T[]
  rowKey: keyof T | ((row: T) => string)
  isLoading?: boolean
  maxHeight?: string
  // Pagination
  total: number
  page: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
  pageSizeOptions?: number[]
}

function getRowKey<T>(row: T, rowKey: DataTableProps<T>['rowKey']): string {
  if (typeof rowKey === 'function') return rowKey(row)
  return String(row[rowKey])
}

function getCellValue<T>(row: T, key: string): ReactNode {
  return String((row as Record<string, unknown>)[key] ?? '')
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
  isLoading = false,
  maxHeight = '480px',
  total,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions,
}: DataTableProps<T>) {
  const skeletonCount = Math.min(pageSize, 10)

  return (
    <div className="space-y-2">
      {/* Table with sticky header */}
      <div
        className="rounded-md border *:data-[slot=table-container]:overflow-y-auto *:data-[slot=table-container]:max-h-(--table-max-h)"
        style={{ '--table-max-h': maxHeight } as React.CSSProperties}
      >
        <Table>
          <TableHeader>
            <TableRow className="bg-background sticky top-0 z-10 shadow-[0_1px_0_0_hsl(var(--border))]">
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className={cn(col.headerClassName ?? col.className)}
                >
                  {col.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              Array.from({ length: skeletonCount }).map((_, i) => (
                <TableRow key={i}>
                  {columns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      <Skeleton className="h-5 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : data.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center text-muted-foreground"
                >
                  Không có dữ liệu
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow key={getRowKey(row, rowKey)}>
                  {columns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      {col.cell ? col.cell(row) : getCellValue(row, col.key)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <DataTablePagination
        total={total}
        page={page}
        pageSize={pageSize}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
        pageSizeOptions={pageSizeOptions}
      />
    </div>
  )
}
