'use client'

import Link from 'next/link'
import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        <Logo />
        
        <nav className="hidden items-center gap-8 md:flex">
          <Link 
            href="#features" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            المميزات
          </Link>
          <Link 
            href="#why-wazen" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            لماذا وازن
          </Link>
          <Link 
            href="#about" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            من نحن
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/login">
            <Button variant="ghost" size="sm">
              تسجيل الدخول
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm">
              إنشاء حساب
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
