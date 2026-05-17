'use client'

import { useData } from '@/contexts/data-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  AlertTriangle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'

export function OverviewCards() {
  const { totalIncome, totalExpenses, balance, getSpendingStatus } = useData()
  const spendingStatus = getSpendingStatus()

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('ar-SA') + ' ر.س'
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Total Income */}
      <Card className="border-border/50">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            إجمالي الدخل
          </CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/10">
            <TrendingUp className="h-4 w-4 text-success" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-success">
            {formatCurrency(totalIncome)}
          </div>
        </CardContent>
      </Card>

      {/* Total Expenses */}
      <Card className="border-border/50">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            إجمالي المصروفات
          </CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
            <TrendingDown className="h-4 w-4 text-destructive" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">
            {formatCurrency(totalExpenses)}
          </div>
        </CardContent>
      </Card>

      {/* Balance */}
      <Card className="border-border/50">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            صافي الرصيد
          </CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Wallet className="h-4 w-4 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${balance >= 0 ? 'text-success' : 'text-destructive'}`}>
            {formatCurrency(balance)}
          </div>
        </CardContent>
      </Card>

      {/* Spending Status */}
      <Card className={`border-border/50 ${
        spendingStatus.status === 'excellent' ? 'bg-success/5' :
        spendingStatus.status === 'warning' ? 'bg-warning/5' :
        'bg-destructive/5'
      }`}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            حالة الإنفاق
          </CardTitle>
          <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
            spendingStatus.status === 'excellent' ? 'bg-success/10' :
            spendingStatus.status === 'warning' ? 'bg-warning/10' :
            'bg-destructive/10'
          }`}>
            {spendingStatus.status === 'excellent' ? (
              <CheckCircle2 className="h-4 w-4 text-success" />
            ) : spendingStatus.status === 'warning' ? (
              <AlertCircle className="h-4 w-4 text-warning" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-destructive" />
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className={`text-sm font-medium ${
            spendingStatus.status === 'excellent' ? 'text-success' :
            spendingStatus.status === 'warning' ? 'text-warning-foreground' :
            'text-destructive'
          }`}>
            {spendingStatus.message}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
