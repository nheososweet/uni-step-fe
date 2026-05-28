import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const subjects = [
  {
    name: 'Toán',
    icon: '📐',
    mastery: 78,
    lastLesson: 'Bài 4: Cộng phân số',
    color: 'bg-violet-100 dark:bg-violet-950/40',
    barColor: 'bg-violet-500',
  },
  {
    name: 'Tiếng Anh',
    icon: '🌍',
    mastery: 45,
    lastLesson: 'Unit 5: My School',
    color: 'bg-blue-100 dark:bg-blue-950/40',
    barColor: 'bg-blue-500',
  },
  {
    name: 'Ngữ văn',
    icon: '📖',
    mastery: 32,
    lastLesson: 'Bài: Ca dao dân ca',
    color: 'bg-emerald-100 dark:bg-emerald-950/40',
    barColor: 'bg-emerald-500',
  },
  {
    name: 'Vật lý',
    icon: '⚡',
    mastery: 60,
    lastLesson: 'Bài 10: Lực ma sát',
    color: 'bg-amber-100 dark:bg-amber-950/40',
    barColor: 'bg-amber-500',
  },
  {
    name: 'Hóa học',
    icon: '🧪',
    mastery: 20,
    lastLesson: 'Bài 2: Nguyên tử',
    color: 'bg-rose-100 dark:bg-rose-950/40',
    barColor: 'bg-rose-500',
  },
]

function masteryLabel(pct: number) {
  if (pct >= 80) return { text: 'Thành thạo', cls: 'text-emerald-600 dark:text-emerald-400' }
  if (pct >= 50) return { text: 'Đang học', cls: 'text-violet-600 dark:text-violet-400' }
  return { text: 'Mới bắt đầu', cls: 'text-muted-foreground' }
}

export function DemoSubjectsGrid() {
  return (
    <div>
      <h2 className="mb-3 text-base font-semibold">Môn học của bạn</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {subjects.map((s) => {
          const label = masteryLabel(s.mastery)
          return (
            <Card
              key={s.name}
              className="cursor-pointer shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardContent className="p-4">
                <div
                  className={cn(
                    'mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-xl',
                    s.color
                  )}
                >
                  {s.icon}
                </div>
                <p className="font-semibold">{s.name}</p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">{s.lastLesson}</p>

                {/* Mastery bar */}
                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between">
                    <span className={cn('text-xs font-medium', label.cls)}>{label.text}</span>
                    <span className="text-xs font-semibold text-muted-foreground">{s.mastery}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div
                      className={cn('h-full rounded-full transition-all', s.barColor)}
                      style={{ width: `${s.mastery}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
