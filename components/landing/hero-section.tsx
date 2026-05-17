import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, TrendingUp, PieChart, Target } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            <span className="text-muted-foreground">منصة إدارة مالية ذكية</span>
          </div>

          {/* Main Heading */}
          <h1 className="max-w-4xl text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            أدِر أموالك بذكاء مع
            <span className="text-primary"> وازن</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            نظّم مصروفاتك، حلّل إنفاقك، وافهم سلوكك المالي. وازن يساعدك على تحقيق 
            أهدافك المالية وبناء مستقبل مالي أفضل.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/register">
              <Button size="lg" className="h-12 px-8 text-base">
                ابدأ مجانًا
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" className="h-12 px-8 text-base">
                اكتشف المميزات
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 md:gap-16">
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <p className="mt-3 text-2xl font-bold md:text-3xl">تحليل</p>
              <p className="text-sm text-muted-foreground">ذكي للإنفاق</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <PieChart className="h-6 w-6 text-primary" />
              </div>
              <p className="mt-3 text-2xl font-bold md:text-3xl">تصنيف</p>
              <p className="text-sm text-muted-foreground">تلقائي للفئات</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <p className="mt-3 text-2xl font-bold md:text-3xl">أهداف</p>
              <p className="text-sm text-muted-foreground">مالية واضحة</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
