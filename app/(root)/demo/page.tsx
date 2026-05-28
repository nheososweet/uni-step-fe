import { DemoGreetingCard } from './_components/demo-greeting-card'
import { DemoContinueLearningCard } from './_components/demo-continue-learning-card'
import { DemoStatsCard } from './_components/demo-stats-card'
import { DemoSubjectsGrid } from './_components/demo-subjects-grid'
import { DemoRecentActivity } from './_components/demo-recent-activity'

export default function DemoPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <DemoGreetingCard />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DemoContinueLearningCard />
        </div>
        <DemoStatsCard />
      </div>

      <DemoSubjectsGrid />
      <DemoRecentActivity />
    </div>
  )
}
