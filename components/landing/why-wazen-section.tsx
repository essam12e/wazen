import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2 } from 'lucide-react'

const reasons = [
  {
    title: 'مصمم للمستخدم العربي',
    description: 'واجهة عربية كاملة من اليمين لليسار مع دعم كامل للغة العربية',
    points: ['تصميم RTL احترافي', 'خط عربي أنيق', 'تجربة مستخدم سلسة']
  },
  {
    title: 'تحليل مالي متقدم',
    description: 'خوارزميات ذكية تحلل إنفاقك وتعطيك رؤى قيّمة',
    points: ['مؤشرات الصحة المالية', 'توصيات مخصصة', 'تقارير شهرية']
  },
  {
    title: 'سهولة الاستخدام',
    description: 'إدخال البيانات يدويًا أو آليًا عبر ملفات CSV',
    points: ['إدخال يدوي سريع', 'استيراد CSV', 'تصنيف تلقائي']
  }
]

export function WhyWazenSection() {
  return (
    <section id="why-wazen" className="bg-secondary/30 py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            لماذا وازن؟
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            نقدم لك تجربة مالية فريدة مصممة خصيصًا لاحتياجاتك
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Card 
              key={index}
              className="border-border/50 bg-card shadow-sm"
            >
              <CardContent className="p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{reason.title}</h3>
                <p className="mt-2 text-muted-foreground">{reason.description}</p>
                
                <ul className="mt-6 space-y-3">
                  {reason.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
