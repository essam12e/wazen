'use client'

import * as React from 'react'
import { useAuth } from '@/contexts/auth-context'

export interface Transaction {
  id: string
  date: string
  description: string
  category: string
  amount: number
  type: 'income' | 'expense'
}

export const CATEGORIES = {
  income: [
    'راتب',
    'مكافأة',
    'استثمار',
    'هدية',
    'بيع',
    'أخرى'
  ],
  expense: [
    'طعام',
    'مواصلات',
    'سكن',
    'فواتير',
    'تسوق',
    'ترفيه',
    'صحة',
    'تعليم',
    'اشتراكات',
    'أخرى'
  ]
}

interface DataContextType {
  transactions: Transaction[]
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void
  addTransactions: (transactions: Omit<Transaction, 'id'>[]) => void
  deleteTransaction: (id: string) => void
  clearAllData: () => void
  totalIncome: number
  totalExpenses: number
  balance: number
  getSpendingStatus: () => { status: 'excellent' | 'warning' | 'danger'; message: string }
  getTopCategories: () => { category: string; amount: number; percentage: number }[]
  getRecommendations: () => string[]
  getMonthlyData: () => { month: string; income: number; expense: number }[]
}

const DataContext = React.createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [transactions, setTransactions] = React.useState<Transaction[]>([])

  // Load transactions when user changes
  React.useEffect(() => {
    if (user) {
      const stored = localStorage.getItem(`wazen_transactions_${user.id}`)
      if (stored) {
        setTransactions(JSON.parse(stored))
      } else {
        setTransactions([])
      }
    } else {
      setTransactions([])
    }
  }, [user])

  // Save transactions whenever they change
  const saveTransactions = React.useCallback((newTransactions: Transaction[]) => {
    if (user) {
      localStorage.setItem(`wazen_transactions_${user.id}`, JSON.stringify(newTransactions))
    }
    setTransactions(newTransactions)
  }, [user])

  const addTransaction = React.useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID()
    }
    saveTransactions([newTransaction, ...transactions])
  }, [transactions, saveTransactions])

  const addTransactions = React.useCallback((newTransactions: Omit<Transaction, 'id'>[]) => {
    const transactionsWithIds = newTransactions.map(t => ({
      ...t,
      id: crypto.randomUUID()
    }))
    saveTransactions([...transactionsWithIds, ...transactions])
  }, [transactions, saveTransactions])

  const deleteTransaction = React.useCallback((id: string) => {
    saveTransactions(transactions.filter(t => t.id !== id))
  }, [transactions, saveTransactions])

  const clearAllData = React.useCallback(() => {
    saveTransactions([])
  }, [saveTransactions])

  const totalIncome = React.useMemo(() => 
    transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
  , [transactions])

  const totalExpenses = React.useMemo(() => 
    transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
  , [transactions])

  const balance = totalIncome - totalExpenses

  const getSpendingStatus = React.useCallback(() => {
    if (totalIncome === 0) {
      return { status: 'warning' as const, message: 'أضف بيانات الدخل لتحليل وضعك المالي' }
    }
    
    const spendingRatio = totalExpenses / totalIncome
    
    if (spendingRatio > 0.9) {
      return { status: 'danger' as const, message: 'تحذير: هناك صرف أكثر من اللازم!' }
    } else if (spendingRatio > 0.7) {
      return { status: 'warning' as const, message: 'الإنفاق يحتاج متابعة' }
    } else {
      return { status: 'excellent' as const, message: 'الوضع المالي ممتاز' }
    }
  }, [totalIncome, totalExpenses])

  const getTopCategories = React.useCallback(() => {
    const expensesByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount
        return acc
      }, {} as Record<string, number>)

    const sorted = Object.entries(expensesByCategory)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
      }))

    return sorted
  }, [transactions, totalExpenses])

  const getRecommendations = React.useCallback(() => {
    const recommendations: string[] = []
    const topCategories = getTopCategories()
    const status = getSpendingStatus()

    if (transactions.length === 0) {
      recommendations.push('ابدأ بإضافة معاملاتك المالية لتحصل على تحليل دقيق')
      return recommendations
    }

    if (status.status === 'danger') {
      recommendations.push('قلّل من المصروفات غير الضرورية')
      if (topCategories.length > 0) {
        recommendations.push(`راجع إنفاقك على "${topCategories[0].category}" - الأعلى صرفًا`)
      }
    }

    if (status.status === 'warning') {
      recommendations.push('حاول توفير 20-30% من دخلك شهريًا')
    }

    if (balance > 0) {
      recommendations.push(`لديك فائض ${balance.toLocaleString('ar-SA')} ر.س - فكّر في استثماره`)
    }

    if (topCategories.some(c => c.category === 'اشتراكات' && c.percentage > 10)) {
      recommendations.push('راجع اشتراكاتك الشهرية - قد تجد ما يمكن إلغاؤه')
    }

    return recommendations.length > 0 ? recommendations : ['استمر في تتبع مصروفاتك للحصول على رؤى أفضل']
  }, [transactions, getTopCategories, getSpendingStatus, balance])

  const getMonthlyData = React.useCallback(() => {
    const monthlyData: Record<string, { income: number; expense: number }> = {}
    
    transactions.forEach(t => {
      const month = t.date.slice(0, 7) // YYYY-MM
      if (!monthlyData[month]) {
        monthlyData[month] = { income: 0, expense: 0 }
      }
      if (t.type === 'income') {
        monthlyData[month].income += t.amount
      } else {
        monthlyData[month].expense += t.amount
      }
    })

    return Object.entries(monthlyData)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([month, data]) => ({
        month: new Date(month + '-01').toLocaleDateString('ar-SA', { month: 'short', year: 'numeric' }),
        ...data
      }))
  }, [transactions])

  return (
    <DataContext.Provider value={{
      transactions,
      addTransaction,
      addTransactions,
      deleteTransaction,
      clearAllData,
      totalIncome,
      totalExpenses,
      balance,
      getSpendingStatus,
      getTopCategories,
      getRecommendations,
      getMonthlyData
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = React.useContext(DataContext)
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}
