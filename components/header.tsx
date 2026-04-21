"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">TF</span>
            </div>
            <span className="font-semibold text-lg text-foreground">TextileFinds</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/sell"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
            >
              Предложения
            </Link>
            <Link
              href="/buy"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
            >
              Заявки
            </Link>
            <Link
              href="/categories"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
            >
              Компании
            </Link>
            <Link
              href="/request-price"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
            >
              Запросить цены
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm">
              Войти
            </Button>
            <Button size="sm">
              Регистрация
            </Button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-3">
              <Link
                href="/sell"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium px-2 py-2"
              >
                Предложения
              </Link>
              <Link
                href="/buy"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium px-2 py-2"
              >
                Заявки
              </Link>
              <Link
                href="/categories"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium px-2 py-2"
              >
                Компании
              </Link>
              <Link
                href="/request-price"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium px-2 py-2"
              >
                Запросить цены
              </Link>
              <div className="flex gap-2 mt-2 px-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Войти
                </Button>
                <Button size="sm" className="flex-1">
                  Регистрация
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
