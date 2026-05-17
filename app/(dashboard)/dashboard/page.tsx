'use client'

import { OverviewCards } from '@/components/dashboard/overview-cards'
import { TopCategories } from '@/components/dashboard/top-categories'
import { SmartRecommendations } from '@/components/dashboard/smart-recommendations'
import { MonthlyChart } from '@/components/dashboard/monthly-chart'
import { RecentTransactions } from '@/components/dashboard/recent-transactions'

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">نظرة عامة</h1>
        <p className="text-muted-foreground">
          ملخص وضعك المالي وتحليل إنفاقك
        </p>
      </div>

      {/* Overview Cards */}
      <OverviewCards />

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Chart */}
        <MonthlyChart />
        
        {/* Top Categories */}
        <TopCategories />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Transactions */}
        <RecentTransactions />
        
        {/* Smart Recommendations */}
        <SmartRecommendations />
      </div>
    </div>
  )
}
