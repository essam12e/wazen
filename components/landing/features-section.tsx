import { Card, CardContent } from '@/components/ui/card'
import { 
  Wallet, 
  BarChart3, 
  Bell, 
  PiggyBank, 
  Shield, 
  Smartphone 
} from 'lucide-react'

const features = [
  {
    icon: Wallet,
    title: 'تتبع المصروفات',
    description: 'سجّل جميع مصروفاتك ودخلك بسهولة وتابع حركتك المالية بشكل يومي'
  },
  {
    icon: BarChart3,
    title: 'تحليل ذكي',
    description: 'احصل على تحليلات مفصّلة لإنفاقك مع رسوم بيانية واضحة وسهلة الفهم'
  },
  {
    icon: Bell,
    title: 'تنبيهات ذكية',
    description: 'استلم تنبيهات فورية عند تجاوز الميزانية أو وجود إنفاق غير طبيعي'
  },
  {
    icon: PiggyBank,
    title: 'خطط الادخار',
    description: 'أنشئ أهدافًا ادخارية وتابع تقدمك نحو تحقيقها بشكل مرئي'
  },
  {
    icon: Shield,
    title: 'خصوصية تامة',
    description: 'بياناتك محمية بأعلى معايير الأمان ولن تُشارك مع أي طرف ثالث'
  },
  {
    icon: Smartphone,
    title: 'واجهة سهلة',
    description: 'تصميم عربي أنيق وسهل الاستخدام يناسب جميع المستويات'
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            مميزات تجعل حياتك المالية أسهل
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            وازن يوفر لك جميع الأدوات التي تحتاجها لإدارة أموالك بفعالية
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group relative overflow-hidden border-border/50 bg-card/50 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
