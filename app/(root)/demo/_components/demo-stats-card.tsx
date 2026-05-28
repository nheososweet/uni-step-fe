import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export function DemoStatsCard() {
  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Thống kê
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* XP */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl dark:bg-amber-950/40">
            ⭐
          </div>
          <div>
            <p className="text-lg font-bold leading-none">1,240 XP</p>
            <p className="mt-0.5 text-xs text-muted-foreground">+120 hôm nay</p>
          </div>
        </div>

        <Separator />

        {/* Streak */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-xl dark:bg-orange-950/40">
            🔥
          </div>
          <div>
            <p className="text-lg font-bold leading-none">5 ngày</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Chuỗi học liên tiếp</p>
          </div>
        </div>

        <Separator />

        {/* Weekly goal */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-xl dark:bg-violet-950/40">
            🎯
          </div>
          <div>
            <p className="text-lg font-bold leading-none">4 / 5</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Ngày học tuần này</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
