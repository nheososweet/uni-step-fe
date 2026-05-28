'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DataTable, type DataTableColumn } from '@/components/common/data-table'
import { ConfirmModal } from '@/components/common/confirm-modal'
import { useUsers } from '../hooks/use-users'
import { useDeleteUser } from '../hooks/use-user-mutations'
import type { User } from '../types'

export function UserTable() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const { data, isLoading } = useUsers({ page, pageSize })
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser()

  const users: User[] = data?.data?.items ?? []
  const total = data?.data?.total ?? 0

  const columns: DataTableColumn<User>[] = [
    {
      key: 'name',
      header: 'Tên',
      className: 'font-medium',
    },
    {
      key: 'email',
      header: 'Email',
    },
    {
      key: 'role',
      header: 'Vai trò',
      cell: (row) => (
        <Badge variant={row.role === 'admin' ? 'default' : 'secondary'}>
          {row.role}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      headerClassName: 'w-[80px]',
      cell: (row) => (
        <Button
          variant="ghost"
          size="sm"
          className="text-destructive hover:text-destructive"
          onClick={() => setDeleteId(row.id)}
        >
          Xoá
        </Button>
      ),
    },
  ]

  return (
    <>
      <DataTable
        columns={columns}
        data={users}
        rowKey="id"
        isLoading={isLoading}
        total={total}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size)
          setPage(1)
        }}
      />

      <ConfirmModal
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        title="Xoá người dùng?"
        description="Hành động này không thể hoàn tác."
        confirmLabel={isDeleting ? 'Đang xoá...' : 'Xoá'}
        variant="destructive"
        onConfirm={() => {
          if (deleteId) deleteUser(deleteId)
          setDeleteId(null)
        }}
      />
    </>
  )
}
