import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center lg:px-12 lg:py-24">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
          </div>

          <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
            ابدأ رحلتك المالية اليوم
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80">
            انضم إلى وازن الآن واحصل على رؤية واضحة لوضعك المالي. 
            ابدأ بتسجيل مصروفاتك واكتشف كيف يمكنك تحسين عاداتك المالية.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button 
                size="lg" 
                variant="secondary"
                className="h-12 px-8 text-base"
              >
                إنشاء حساب مجاني
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button 
                size="lg" 
                variant="ghost"
                className="h-12 px-8 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                لدي حساب بالفعل
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
