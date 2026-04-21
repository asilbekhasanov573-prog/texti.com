import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">TF</span>
              </div>
              <span className="font-semibold text-lg text-foreground">TextileFinds</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Текстильная оптовая торговая площадка для производителей и покупателей
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Навигация</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/sell" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Предложения
                </Link>
              </li>
              <li>
                <Link href="/buy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Заявки
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Компании
                </Link>
              </li>
              <li>
                <Link href="/request-price" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Запросить цены
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Категории</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/companies?categories=10" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Одежда и аксессуары
                </Link>
              </li>
              <li>
                <Link href="/companies?categories=11" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Пряжа и нити
                </Link>
              </li>
              <li>
                <Link href="/companies?categories=17" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Полотно и ткань
                </Link>
              </li>
              <li>
                <Link href="/companies?categories=12" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Домашний текстиль
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Контакты</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">
                Email: info@textilefinds.com
              </li>
              <li className="text-sm text-muted-foreground">
                Телефон: +998 90 123 45 67
              </li>
              <li className="text-sm text-muted-foreground">
                Адрес: Ташкент, Узбекистан
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} TextileFinds. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  )
}
