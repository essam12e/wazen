'use client'

import { useData } from '@/contexts/data-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

export function MonthlyChart() {
  const { getMonthlyData, transactions } = useData()
  const monthlyData = getMonthlyData()

  if (transactions.length === 0) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">الدخل والمصروفات الشهرية</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            أضف معاملات لعرض الرسم البياني
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">الدخل والمصروفات الشهرية</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} layout="vertical">
              <XAxis type="number" tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} />
              <YAxis dataKey="month" type="category" width={80} />
              <Tooltip 
                formatter={(value: number) => [`${value.toLocaleString('ar-SA')} ر.س`]}
                labelStyle={{ textAlign: 'right' }}
                contentStyle={{ 
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="income" name="الدخل" fill="var(--chart-2)" radius={4} />
              <Bar dataKey="expense" name="المصروفات" fill="var(--chart-3)" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
