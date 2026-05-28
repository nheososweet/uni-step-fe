import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { BookOpen, ChevronRight, Clock } from 'lucide-react'

export function DemoContinueLearningCard() {
  return (
    <Card className="lg:col-span-2 shadow-sm">
      <CardHeader className="pb-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Tiếp tục học
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Subject + Chapter breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Toán</span>
          <span>·</span>
          <span>Chương 3: Phân số</span>
        </div>

        {/* Lesson title */}
        <div>
          <h2 className="text-lg font-semibold leading-snug">
            Bài 4: Cộng phân số khác mẫu số
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              <Clock className="mr-1 h-3 w-3" />
              ~15 phút còn lại
            </Badge>
            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-400 text-xs">
              Đang học
            </Badge>
          </div>
        </div>

        {/* Progress */}
        <div>
          <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
            <span>Tiến độ bài học</span>
            <span className="font-medium">65%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: '65%' }} />
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">Đã hoàn thành 3 / 5 phần</p>
        </div>

        {/* Action */}
        <Button className="w-full gap-2 shadow-sm">
          Tiếp tục học
          <ChevronRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}
