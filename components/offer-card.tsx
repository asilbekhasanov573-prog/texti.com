import Link from "next/link"
import { MapPin, Star, MessageSquare } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface OfferCardProps {
  id: number
  title: string
  minOrder: string
  company: string
  rating: number
  reviews: number
  location: string
  date: string
  category: string
  categorySlug: string
}

export function OfferCard({
  id,
  title,
  minOrder,
  company,
  rating,
  reviews,
  location,
  date,
  category,
  categorySlug,
}: OfferCardProps) {
  return (
    <Link href={`/sell/${id}`}>
      <Card className="group hover:shadow-lg transition-shadow duration-300 h-full">
        <CardContent className="p-5">
          <h3 className="font-medium text-foreground line-clamp-2 mb-3 group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          {minOrder && (
            <p className="text-sm text-muted-foreground mb-3">
              Минимальный заказ: {minOrder}
            </p>
          )}
          
          <p className="text-sm font-medium text-foreground mb-3">{company}</p>
          
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-medium">{rating}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MessageSquare className="h-4 w-4" />
              <span className="text-sm">{reviews}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{date}</span>
            <Link href={`/companies?categories=${categorySlug}`}>
              <Badge variant="secondary" className="hover:bg-secondary/80">
                {category}
              </Badge>
            </Link>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
