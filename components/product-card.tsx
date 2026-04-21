import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface ProductCardProps {
  id: number
  title: string
  price: string
  quantity: string
  location: string
  image: string
  inStock?: boolean
}

export function ProductCard({
  id,
  title,
  price,
  quantity,
  location,
  image,
  inStock = true,
}: ProductCardProps) {
  return (
    <Link href={`/sell/${id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {inStock && (
            <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
              В наличии
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="font-medium text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-xl font-bold text-primary mb-2">{price}</p>
          <p className="text-sm text-muted-foreground mb-2">Количество: {quantity}</p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
