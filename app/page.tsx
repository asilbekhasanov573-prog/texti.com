import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { OfferCard } from "@/components/offer-card"
import { Button } from "@/components/ui/button"

const productsInStock = [
  {
    id: 11164,
    title: "Детское платье",
    price: "35000 $",
    quantity: "50 шт",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&h=300&fit=crop",
  },
  {
    id: 11157,
    title: 'Детский комплект "Spider Man" в наличии!',
    price: "10.6 $",
    quantity: "250 шт",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=300&fit=crop",
  },
  {
    id: 11147,
    title: "Двойка детская",
    price: "4 $",
    quantity: "400 шт",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop",
  },
  {
    id: 11134,
    title: "Open End пряжа в наличии!",
    price: "2.25 $",
    quantity: "100 000 кг",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
  },
  {
    id: 11133,
    title: 'Детский комплект "Donald duck" в наличии!',
    price: "8.95 $",
    quantity: "250 шт",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=300&fit=crop",
  },
  {
    id: 11131,
    title: "Готовые десткие футболки 100% хлопок цвет белый",
    price: "1.5 $",
    quantity: "15 000 шт",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=300&fit=crop",
  },
  {
    id: 11120,
    title: "Детский матрас",
    price: "4800 $",
    quantity: "600 шт",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
  },
  {
    id: 11119,
    title: "Мужские трикотажные футболки из Турецкого ХБ в наличии.",
    price: "3.20 $",
    quantity: "1 300 шт",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
  },
  {
    id: 11118,
    title: "Biz trikotaj mahsulotlarini tikish va ishlab chiqarish bo'yicha zakas olamiz.",
    price: "9 $",
    quantity: "1 000 шт",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=300&fit=crop",
  },
  {
    id: 11101,
    title: 'Детский комплект "Minnie Mouse" в наличии!',
    price: "8.25 $",
    quantity: "250 шт",
    location: "Узбекистан",
    image: "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=400&h=300&fit=crop",
  },
]

const offers = [
  {
    id: 11155,
    title: "Хб пряжа Open End от FT TEXTILE GROUP!",
    minOrder: "20000 шт",
    company: "FT TEXTILE GROUP LLC",
    rating: 0,
    reviews: 0,
    location: "Узбекистан",
    date: "27.03.2026",
    category: "Пряжа и нити",
    categorySlug: "11",
  },
  {
    id: 11154,
    title: "Футер 2-нитка | Состав: 95/5% хб/эластан 240гр",
    minOrder: "1000 шт",
    company: "Paxtakor Teks",
    rating: 5,
    reviews: 1,
    location: "Узбекистан",
    date: "27.03.2026",
    category: "Полотно и ткань",
    categorySlug: "17",
  },
  {
    id: 11153,
    title: "Меланжевая пряжа хлопок/полиэстер от Khilal VorTex!",
    minOrder: "5000 шт",
    company: "KHILAL TEX",
    rating: 0,
    reviews: 0,
    location: "Узбекистан",
    date: "27.03.2026",
    category: "Пряжа и нити",
    categorySlug: "11",
  },
  {
    id: 11152,
    title: "Мужская футболка с воротником (поло) от производителя Deniz Teks!",
    minOrder: "1000 шт",
    company: "ИП ООО Deniz Teks",
    rating: 0,
    reviews: 0,
    location: "Узбекистан",
    date: "27.03.2026",
    category: "Одежда и аксессуары",
    categorySlug: "10",
  },
  {
    id: 11151,
    title: "Полотно футер 2-нитка от производителя — Zelal Tekstil",
    minOrder: "2000 шт",
    company: "ИП ООО Zelal Tekstil",
    rating: 0,
    reviews: 0,
    location: "Узбекистан",
    date: "27.03.2026",
    category: "Полотно и ткань",
    categorySlug: "17",
  },
  {
    id: 11150,
    title: "Покраска полотна под заказ!",
    minOrder: "200 шт",
    company: 'OOO "STAMPA TEXTILE"',
    rating: 5,
    reviews: 1,
    location: "Узбекистан",
    date: "27.03.2026",
    category: "Услуги",
    categorySlug: "18",
  },
  {
    id: 11149,
    title: "Футболки-Поло",
    minOrder: "20 шт",
    company: "PromoWear",
    rating: 0,
    reviews: 0,
    location: "Узбекистан",
    date: "27.03.2026",
    category: "Одежда и аксессуары",
    categorySlug: "10",
  },
  {
    id: 11148,
    title: "Кепки под ваш бренд!",
    minOrder: "500 шт",
    company: "Bunyodkor Textile",
    rating: 0,
    reviews: 0,
    location: "Узбекистан",
    date: "27.03.2026",
    category: "Одежда и аксессуары",
    categorySlug: "10",
  },
  {
    id: 11146,
    title: "30/1 Karde — Sifatli paxta ip ulgurji",
    minOrder: "200 шт",
    company: "POWER YARN LLC",
    rating: 0,
    reviews: 0,
    location: "Узбекистан",
    date: "27.03.2026",
    category: "Пряжа и нити",
    categorySlug: "11",
  },
  {
    id: 11144,
    title: "Цифровая печать на полотне от Stampa Textile!",
    minOrder: "200 шт",
    company: 'OOO "STAMPA TEXTILE"',
    rating: 5,
    reviews: 1,
    location: "Узбекистан",
    date: "26.03.2026",
    category: "Услуги",
    categorySlug: "18",
  },
  {
    id: 11143,
    title: "Классические туфли от Perfect Shoes",
    minOrder: "50 шт",
    company: "Perfect shoes",
    rating: 0,
    reviews: 0,
    location: "Узбекистан",
    date: "26.03.2026",
    category: "Обувь и кожа",
    categorySlug: "19",
  },
  {
    id: 11142,
    title: "Спальные мешки от производителя ELIMA!",
    minOrder: "100 шт",
    company: 'ООО "ELIMA"',
    rating: 0,
    reviews: 0,
    location: "Узбекистан",
    date: "26.03.2026",
    category: "Одежда и аксессуары",
    categorySlug: "10",
  },
]

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Products in Stock Section */}
        <section className="py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Товары в наличии</h2>
              <Link href="/products-in-stock">
                <Button variant="ghost" className="gap-2">
                  Все товары
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {productsInStock.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        {/* Offers Section */}
        <section className="py-8 md:py-12 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Предложения</h2>
              <Link href="/sell">
                <Button variant="ghost" className="gap-2">
                  Все предложения
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {offers.map((offer) => (
                <OfferCard key={offer.id} {...offer} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                Присоединяйтесь к TextileFinds
              </h2>
              <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
                Зарегистрируйтесь сегодня и получите доступ к тысячам предложений от производителей текстиля
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary">
                  Разместить предложение
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Запросить цены
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
