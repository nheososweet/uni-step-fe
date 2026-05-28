import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { CheckCircle2, Star, Trophy, Unlock, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const activities = [
  {
    icon: CheckCircle2,
    iconBg: 'bg-emerald-100 dark:bg-emerald-950/40',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    text: 'Hoàn thành Bài 3: Phân số bằng nhau',
    subject: 'Toán',
    time: '2 giờ trước',
    xp: '+40 XP',
  },
  {
    icon: Zap,
    iconBg: 'bg-amber-100 dark:bg-amber-950/40',
    iconColor: 'text-amber-600 dark:text-amber-400',
    text: 'Đạt 8/10 câu luyện tập Phân số',
    subject: 'Toán',
    time: 'Hôm qua',
    xp: '+80 XP',
  },
  {
    icon: Trophy,
    iconBg: 'bg-violet-100 dark:bg-violet-950/40',
    iconColor: 'text-violet-600 dark:text-violet-400',
    text: 'Đạt thành tích: Học 3 ngày liên tiếp',
    subject: null,
    time: 'Hôm qua',
    xp: '+50 XP',
  },
  {
    icon: Unlock,
    iconBg: 'bg-blue-100 dark:bg-blue-950/40',
    iconColor: 'text-blue-600 dark:text-blue-400',
    text: 'Mở khóa Chương 3: Phân số',
    subject: 'Toán',
    time: '2 ngày trước',
    xp: null,
  },
  {
    icon: Star,
    iconBg: 'bg-orange-100 dark:bg-orange-950/40',
    iconColor: 'text-orange-600 dark:text-orange-400',
    text: 'Điểm tuyệt đối: Bài kiểm tra Unit 4',
    subject: 'Tiếng Anh',
    time: '3 ngày trước',
    xp: '+100 XP',
  },
]

export function DemoRecentActivity() {
  return (
    <div>
      <h2 className="mb-3 text-base font-semibold">Hoạt động gần đây</h2>
      <Card className="shadow-sm">
        <CardContent className="divide-y p-0">
          {activities.map((a, i) => {
            const Icon = a.icon
            return (
              <div key={i} className="flex items-center gap-4 px-5 py-3.5">
                <div
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
                    a.iconBg
                  )}
                >
                  <Icon className={cn('h-4 w-4', a.iconColor)} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{a.text}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.subject ? `${a.subject} · ` : ''}{a.time}
                  </p>
                </div>
                {a.xp && (
                  <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
                    {a.xp}
                  </span>
                )}
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
