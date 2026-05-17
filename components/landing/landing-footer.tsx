import Link from 'next/link'
import { Logo } from '@/components/logo'
import { Scale } from 'lucide-react'

export function LandingFooter() {
  return (
    <footer className="border-t border-border bg-muted/30 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Scale className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold">وازن | Wazen</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <Link href="#features" className="transition-colors hover:text-foreground">
              المميزات
            </Link>
            <Link href="#why-wazen" className="transition-colors hover:text-foreground">
              لماذا وازن
            </Link>
            <Link href="#about" className="transition-colors hover:text-foreground">
              من نحن
            </Link>
            <Link href="/login" className="transition-colors hover:text-foreground">
              تسجيل الدخول
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} وازن. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}
