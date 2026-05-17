'use client'

import { useData } from '@/contexts/data-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

export function TopCategories() {
  const { getTopCategories, transactions } = useData()
  const topCategories = getTopCategories()

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('ar-SA') + ' ر.س'
  }

  if (transactions.length === 0) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">أعلى الفئات صرفًا</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-40 items-center justify-center text-muted-foreground">
            أضف معاملات لعرض التحليل
          </div>
        </CardContent>
      </Card>
    )
  }

  if (topCategories.length === 0) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">أعلى الفئات صرفًا</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-40 items-center justify-center text-muted-foreground">
            لا توجد مصروفات بعد
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">أعلى الفئات صرفًا</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {topCategories.map((category, index) => (
          <div key={category.category} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{category.category}</span>
              <span className="text-muted-foreground">
                {formatCurrency(category.amount)} ({category.percentage.toFixed(1)}%)
              </span>
            </div>
            <Progress 
              value={category.percentage} 
              className="h-2"
            />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
