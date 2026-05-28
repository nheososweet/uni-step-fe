import type { Metadata } from 'next'
import { UserTable } from '@/features/users/components/user-table'
import { UsersPageHeader } from './_components/users-page-header'

export const metadata: Metadata = { title: 'Quản lý người dùng' }

export default function UsersPage() {
  return (
    <div className="space-y-4">
      <UsersPageHeader />
      <UserTable />
    </div>
  )
}
