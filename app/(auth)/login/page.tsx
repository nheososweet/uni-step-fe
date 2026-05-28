import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Đăng nhập' }

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-sm space-y-4 p-6">
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-bold">Đăng nhập</h1>
          <p className="text-sm text-muted-foreground">Nhập thông tin tài khoản để tiếp tục</p>
        </div>
        {/* Form đăng nhập — tạo trong features/auth/components/login-form.tsx */}
      </div>
    </div>
  )
}
