'use client'

import * as React from 'react'
import { useData } from '@/contexts/data-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { 
  Target, 
  PiggyBank, 
  TrendingUp, 
  Calendar,
  CheckCircle2,
  AlertCircle,
  Lightbulb
} from 'lucide-react'

interface SavingsGoal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  deadline: string
}

export default function PlanningPage() {
  const { totalIncome, totalExpenses, balance, getSpendingStatus, getRecommendations } = useData()
  const spendingStatus = getSpendingStatus()
  const recommendations = getRecommendations()

  // Savings goals state (stored in localStorage)
  const [goals, setGoals] = React.useState<SavingsGoal[]>([])
  const [newGoalName, setNewGoalName] = React.useState('')
  const [newGoalAmount, setNewGoalAmount] = React.useState('')
  const [newGoalDeadline, setNewGoalDeadline] = React.useState('')

  // Load goals from localStorage
  React.useEffect(() => {
    const stored = localStorage.getItem('wazen_savings_goals')
    if (stored) {
      setGoals(JSON.parse(stored))
    }
  }, [])

  // Save goals to localStorage
  const saveGoals = (newGoals: SavingsGoal[]) => {
    localStorage.setItem('wazen_savings_goals', JSON.stringify(newGoals))
    setGoals(newGoals)
  }

  const addGoal = () => {
    if (!newGoalName || !newGoalAmount || !newGoalDeadline) return

    const newGoal: SavingsGoal = {
      id: crypto.randomUUID(),
      name: newGoalName,
      targetAmount: parseFloat(newGoalAmount),
      currentAmount: 0,
      deadline: newGoalDeadline
    }

    saveGoals([...goals, newGoal])
    setNewGoalName('')
    setNewGoalAmount('')
    setNewGoalDeadline('')
  }

  const updateGoalProgress = (id: string, amount: number) => {
    const updatedGoals = goals.map(goal => 
      goal.id === id 
        ? { ...goal, currentAmount: Math.min(amount, goal.targetAmount) }
        : goal
    )
    saveGoals(updatedGoals)
  }

  const deleteGoal = (id: string) => {
    saveGoals(goals.filter(goal => goal.id !== id))
  }

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('ar-SA') + ' ر.س'
  }

  // Calculate recommended monthly savings
  const recommendedSavings = totalIncome > 0 ? totalIncome * 0.2 : 0
  const actualSavings = Math.max(0, balance)
  const savingsRate = totalIncome > 0 ? (actualSavings / totalIncome) * 100 : 0

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">التخطيط المالي</h1>
        <p className="text-muted-foreground">
          خطط لمستقبلك المالي وتابع أهدافك الادخارية
        </p>
      </div>

      {/* Financial Health Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">إجمالي الدخل</p>
                <p className="text-xl font-bold">{formatCurrency(totalIncome)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <Target className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">إجمالي المصروفات</p>
                <p className="text-xl font-bold">{formatCurrency(totalExpenses)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <PiggyBank className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">المدخرات الفعلية</p>
                <p className="text-xl font-bold">{formatCurrency(actualSavings)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10">
                <Calendar className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">نسبة الادخار</p>
                <p className="text-xl font-bold">{savingsRate.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Savings Goals */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              أهداف الادخار
            </CardTitle>
            <CardDescription>
              حدد أهدافك وتابع تقدمك نحو تحقيقها
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Add New Goal Form */}
            <div className="space-y-4 rounded-lg bg-muted/50 p-4">
              <h4 className="font-medium">إضافة هدف جديد</h4>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="space-y-1">
                  <Label htmlFor="goalName" className="text-xs">اسم الهدف</Label>
                  <Input
                    id="goalName"
                    placeholder="مثال: سيارة جديدة"
                    value={newGoalName}
                    onChange={(e) => setNewGoalName(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="goalAmount" className="text-xs">المبلغ المطلوب (ر.س)</Label>
                  <Input
                    id="goalAmount"
                    type="number"
                    placeholder="50000"
                    value={newGoalAmount}
                    onChange={(e) => setNewGoalAmount(e.target.value)}
                    dir="ltr"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="goalDeadline" className="text-xs">الموعد المستهدف</Label>
                  <Input
                    id="goalDeadline"
                    type="date"
                    value={newGoalDeadline}
                    onChange={(e) => setNewGoalDeadline(e.target.value)}
                    dir="ltr"
                  />
                </div>
              </div>
              <Button onClick={addGoal} className="w-full sm:w-auto">
                إضافة الهدف
              </Button>
            </div>

            {/* Goals List */}
            {goals.length === 0 ? (
              <div className="flex h-32 items-center justify-center text-muted-foreground">
                لم تضف أي أهداف ادخارية بعد
              </div>
            ) : (
              <div className="space-y-4">
                {goals.map((goal) => {
                  const progress = (goal.currentAmount / goal.targetAmount) * 100
                  const daysLeft = Math.ceil(
                    (new Date(goal.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                  )
                  
                  return (
                    <div key={goal.id} className="rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{goal.name}</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 text-xs text-muted-foreground hover:text-destructive"
                          onClick={() => deleteGoal(goal.id)}
                        >
                          حذف
                        </Button>
                      </div>
                      
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">التقدم</span>
                          <span className="font-medium">
                            {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                          </span>
                        </div>
                        <Progress value={progress} className="mt-2 h-2" />
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <span className={`text-xs ${daysLeft > 0 ? 'text-muted-foreground' : 'text-destructive'}`}>
                          {daysLeft > 0 ? `متبقي ${daysLeft} يوم` : 'انتهى الموعد'}
                        </span>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            placeholder="أضف مبلغ"
                            className="h-8 w-24 text-xs"
                            dir="ltr"
                            onChange={(e) => {
                              const addAmount = parseFloat(e.target.value) || 0
                              if (addAmount > 0) {
                                updateGoalProgress(goal.id, goal.currentAmount + addAmount)
                                e.target.value = ''
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recommendations & Tips */}
        <div className="space-y-6">
          {/* Spending Status Card */}
          <Card className={`border-border/50 ${
            spendingStatus.status === 'excellent' ? 'bg-success/5' :
            spendingStatus.status === 'warning' ? 'bg-warning/5' :
            'bg-destructive/5'
          }`}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                {spendingStatus.status === 'excellent' ? (
                  <CheckCircle2 className="h-8 w-8 text-success" />
                ) : spendingStatus.status === 'warning' ? (
                  <AlertCircle className="h-8 w-8 text-warning" />
                ) : (
                  <AlertCircle className="h-8 w-8 text-destructive" />
                )}
                <div>
                  <h3 className="text-lg font-semibold">حالة الإنفاق</h3>
                  <p className={`text-sm ${
                    spendingStatus.status === 'excellent' ? 'text-success' :
                    spendingStatus.status === 'warning' ? 'text-warning-foreground' :
                    'text-destructive'
                  }`}>
                    {spendingStatus.message}
                  </p>
                </div>
              </div>

              {totalIncome > 0 && (
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">الادخار الموصى به (20%)</span>
                    <span className="font-medium">{formatCurrency(recommendedSavings)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">المدخرات الفعلية</span>
                    <span className={`font-medium ${actualSavings >= recommendedSavings ? 'text-success' : 'text-warning-foreground'}`}>
                      {formatCurrency(actualSavings)}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Smart Recommendations */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-warning" />
                نصائح لتحسين وضعك المالي
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                      {index + 1}
                    </span>
                    <span className="text-sm text-muted-foreground">{recommendation}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Monthly Budget Tip */}
          <Card className="border-border/50 bg-primary/5">
            <CardContent className="pt-6">
              <h4 className="font-semibold">قاعدة 50/30/20</h4>
              <p className="mt-2 text-sm text-muted-foreground">
                ننصح بتوزيع دخلك كالتالي:
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex items-center justify-between">
                  <span>الاحتياجات الأساسية</span>
                  <span className="font-medium">50% ({formatCurrency(totalIncome * 0.5)})</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>الرغبات والترفيه</span>
                  <span className="font-medium">30% ({formatCurrency(totalIncome * 0.3)})</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>الادخار والاستثمار</span>
                  <span className="font-medium">20% ({formatCurrency(totalIncome * 0.2)})</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
