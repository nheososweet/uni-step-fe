import { Progress } from '@/components/ui/progress'

export function DemoGreetingCard() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-violet-700 p-6 text-white shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-violet-200">Thứ Tư, 28 tháng 5</p>
          <h1 className="mt-1 text-2xl font-bold">Chào buổi chiều, Linh! 👋</h1>
          <p className="mt-1 text-sm text-violet-200">Hôm nay học tốt nhé, còn 1 ngày nữa là đạt mục tiêu tuần!</p>
        </div>
        <div className="text-4xl">🎯</div>
      </div>

      <div className="mt-5">
        <div className="mb-1.5 flex items-center justify-between text-sm">
          <span className="font-medium text-violet-100">Mục tiêu tuần này</span>
          <span className="font-semibold">4 / 5 ngày</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-violet-500/50">
          <div
            className="h-full rounded-full bg-amber-400 transition-all"
            style={{ width: '80%' }}
          />
        </div>
        <p className="mt-1.5 text-xs text-violet-200">Còn 1 ngày nữa để hoàn thành mục tiêu tuần</p>
      </div>
    </div>
  )
}
