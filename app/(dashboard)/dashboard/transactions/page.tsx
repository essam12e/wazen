'use client'

import * as React from 'react'
import { useData, CATEGORIES, type Transaction } from '@/contexts/data-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  PlusCircle, 
  Upload, 
  Trash2, 
  ArrowUpRight, 
  ArrowDownRight,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import Papa from 'papaparse'

export default function TransactionsPage() {
  const { transactions, addTransaction, addTransactions, deleteTransaction, clearAllData } = useData()
  
  // Manual entry state
  const [date, setDate] = React.useState(new Date().toISOString().split('T')[0])
  const [description, setDescription] = React.useState('')
  const [category, setCategory] = React.useState('')
  const [amount, setAmount] = React.useState('')
  const [type, setType] = React.useState<'income' | 'expense'>('expense')
  
  // CSV upload state
  const [csvStatus, setCsvStatus] = React.useState<'idle' | 'success' | 'error'>('idle')
  const [csvMessage, setCsvMessage] = React.useState('')
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!date || !description || !category || !amount) {
      return
    }

    addTransaction({
      date,
      description,
      category,
      amount: parseFloat(amount),
      type
    })

    // Reset form
    setDescription('')
    setAmount('')
    setCategory('')
  }

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const newTransactions: Omit<Transaction, 'id'>[] = []
          
          results.data.forEach((row: any) => {
            // Try to map common CSV column names
            const date = row.date || row.Date || row['التاريخ'] || new Date().toISOString().split('T')[0]
            const description = row.description || row.Description || row['الوصف'] || row['الجهة'] || 'بدون وصف'
            const category = row.category || row.Category || row['الفئة'] || 'أخرى'
            const amount = parseFloat(row.amount || row.Amount || row['المبلغ'] || '0')
            const typeValue = row.type || row.Type || row['النوع'] || 'expense'
            
            if (!isNaN(amount) && amount > 0) {
              newTransactions.push({
                date,
                description,
                category,
                amount,
                type: typeValue === 'income' || typeValue === 'دخل' ? 'income' : 'expense'
              })
            }
          })

          if (newTransactions.length > 0) {
            addTransactions(newTransactions)
            setCsvStatus('success')
            setCsvMessage(`تم استيراد ${newTransactions.length} معاملة بنجاح`)
          } else {
            setCsvStatus('error')
            setCsvMessage('لم يتم العثور على معاملات صالحة في الملف')
          }
        } catch (error) {
          setCsvStatus('error')
          setCsvMessage('حدث خطأ أثناء قراءة الملف')
        }
      },
      error: () => {
        setCsvStatus('error')
        setCsvMessage('فشل في قراءة الملف')
      }
    })

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('ar-SA') + ' ر.س'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">الإدخال والعمليات</h1>
          <p className="text-muted-foreground">
            أضف معاملاتك المالية يدويًا أو عبر ملف CSV
          </p>
        </div>
        {transactions.length > 0 && (
          <Button 
            variant="destructive" 
            size="sm"
            onClick={() => {
              if (confirm('هل أنت متأكد من حذف جميع البيانات؟')) {
                clearAllData()
              }
            }}
          >
            <Trash2 className="ml-2 h-4 w-4" />
            حذف الكل
          </Button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <div className="space-y-6">
          <Tabs defaultValue="manual">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="manual" className="gap-2">
                <PlusCircle className="h-4 w-4" />
                إدخال يدوي
              </TabsTrigger>
              <TabsTrigger value="csv" className="gap-2">
                <Upload className="h-4 w-4" />
                رفع CSV
              </TabsTrigger>
            </TabsList>

            {/* Manual Entry Tab */}
            <TabsContent value="manual">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>إضافة معاملة</CardTitle>
                  <CardDescription>
                    أدخل تفاصيل المعاملة المالية
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleManualSubmit} className="space-y-4">
                    {/* Type Selection */}
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        type="button"
                        variant={type === 'expense' ? 'default' : 'outline'}
                        className="w-full"
                        onClick={() => {
                          setType('expense')
                          setCategory('')
                        }}
                      >
                        <ArrowDownRight className="ml-2 h-4 w-4" />
                        مصروف
                      </Button>
                      <Button
                        type="button"
                        variant={type === 'income' ? 'default' : 'outline'}
                        className="w-full"
                        onClick={() => {
                          setType('income')
                          setCategory('')
                        }}
                      >
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                        دخل
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="date">التاريخ</Label>
                      <Input
                        id="date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        dir="ltr"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">الوصف / الجهة</Label>
                      <Input
                        id="description"
                        placeholder="مثال: سوبرماركت، راتب شهري..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">الفئة</Label>
                      <Select value={category} onValueChange={setCategory} required>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الفئة" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES[type].map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="amount">المبلغ (ر.س)</Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        min="0"
                        step="0.01"
                        required
                        dir="ltr"
                      />
                    </div>

                    <Button type="submit" className="w-full">
                      <PlusCircle className="ml-2 h-4 w-4" />
                      إضافة المعاملة
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* CSV Upload Tab */}
            <TabsContent value="csv">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>استيراد من CSV</CardTitle>
                  <CardDescription>
                    ارفع ملف CSV يحتوي على معاملاتك المالية
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div 
                    className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8 text-center transition-colors hover:border-primary/50 cursor-pointer"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <FileSpreadsheet className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 font-medium">اضغط لرفع ملف CSV</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      أو اسحب الملف وأفلته هنا
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".csv"
                      onChange={handleCSVUpload}
                      className="hidden"
                    />
                  </div>

                  {csvStatus !== 'idle' && (
                    <div className={`flex items-center gap-2 rounded-lg p-3 ${
                      csvStatus === 'success' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                    }`}>
                      {csvStatus === 'success' ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <AlertCircle className="h-5 w-5" />
                      )}
                      <span className="text-sm">{csvMessage}</span>
                    </div>
                  )}

                  <div className="rounded-lg bg-muted/50 p-4">
                    <h4 className="font-medium">تنسيق الملف المطلوب:</h4>
                    <p className="mt-2 text-sm text-muted-foreground">
                      يجب أن يحتوي الملف على الأعمدة التالية:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant="secondary">date / التاريخ</Badge>
                      <Badge variant="secondary">description / الوصف</Badge>
                      <Badge variant="secondary">category / الفئة</Badge>
                      <Badge variant="secondary">amount / المبلغ</Badge>
                      <Badge variant="secondary">type / النوع</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Transactions List */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>جميع المعاملات</span>
              <Badge variant="secondary">{transactions.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {transactions.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-muted-foreground">
                لا توجد معاملات بعد
              </div>
            ) : (
              <ScrollArea className="h-[500px]">
                <div className="space-y-1 p-4 pt-0">
                  {transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between rounded-lg p-3 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          transaction.type === 'income' ? 'bg-success/10' : 'bg-destructive/10'
                        }`}>
                          {transaction.type === 'income' ? (
                            <ArrowUpRight className="h-5 w-5 text-success" />
                          ) : (
                            <ArrowDownRight className="h-5 w-5 text-destructive" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{formatDate(transaction.date)}</span>
                            <Badge variant="secondary" className="text-xs">
                              {transaction.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${
                          transaction.type === 'income' ? 'text-success' : 'text-destructive'
                        }`}>
                          {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => deleteTransaction(transaction.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
