import { Scale, Users, Award } from 'lucide-react'

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              من نحن
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              وازن هي منصة مالية شخصية عربية صُممت لمساعدتك على فهم وإدارة أموالك 
              بشكل أفضل. نؤمن بأن الوعي المالي هو الخطوة الأولى نحو الاستقرار المالي.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              هدفنا هو توفير أدوات بسيطة لكن قوية تساعدك على تتبع مصروفاتك، 
              تحليل عاداتك المالية، ووضع خطط ادخارية تناسب أهدافك.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Scale className="h-6 w-6 text-primary" />
                </div>
                <p className="mt-3 font-semibold">التوازن</p>
                <p className="text-xs text-muted-foreground">المالي</p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <p className="mt-3 font-semibold">للجميع</p>
                <p className="text-xs text-muted-foreground">سهل الاستخدام</p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <p className="mt-3 font-semibold">الجودة</p>
                <p className="text-xs text-muted-foreground">والاحترافية</p>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-8">
              <div className="h-full w-full rounded-2xl border border-border/50 bg-card/80 p-6 shadow-xl backdrop-blur-sm">
                <div className="space-y-4">
                  <div className="h-4 w-3/4 rounded-full bg-muted" />
                  <div className="h-4 w-1/2 rounded-full bg-muted" />
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-success/10 p-4">
                      <div className="h-3 w-16 rounded-full bg-success/30" />
                      <div className="mt-2 h-8 w-24 rounded-lg bg-success/20" />
                    </div>
                    <div className="rounded-xl bg-primary/10 p-4">
                      <div className="h-3 w-16 rounded-full bg-primary/30" />
                      <div className="mt-2 h-8 w-24 rounded-lg bg-primary/20" />
                    </div>
                  </div>
                  <div className="mt-4 rounded-xl bg-muted/50 p-4">
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div 
                          key={i} 
                          className="h-16 flex-1 rounded-lg bg-primary/20"
                          style={{ height: `${20 + i * 12}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
