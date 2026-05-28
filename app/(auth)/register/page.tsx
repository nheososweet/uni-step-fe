import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Đăng ký' }

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-sm space-y-4 p-6">
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-bold">Đăng ký</h1>
          <p className="text-sm text-muted-foreground">Tạo tài khoản mới</p>
        </div>
        {/* Form đăng ký — tạo trong features/auth/components/register-form.tsx */}
      </div>
    </div>
  )
}
