"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Plus } from "lucide-react"
import Link from "next/link"

const relatedProducts = [
  {
    id: 2,
    name: "Organik banan",
    price: "12,000",
    rating: 4.9,
    reviews: 89,
    image: "/organic-bananas.png",
    badge: "Organik",
  },
  {
    id: 3,
    name: "Yangi non",
    price: "8,000",
    rating: 4.7,
    reviews: 156,
    image: "/fresh-bread-loaf.png",
    badge: "Yangi",
  },
  {
    id: 4,
    name: "Sut mahsulotlari",
    price: "25,000",
    rating: 4.6,
    reviews: 67,
    image: "/dairy-products-milk-cheese.jpg",
    badge: "Mashhur",
  },
]

export function RelatedProducts() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8">O'xshash mahsulotlar</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`}>
              <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer">
                <div className="relative">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge
                    className="absolute top-3 left-3"
                    variant={product.badge === "Chegirma" ? "destructive" : "secondary"}
                  >
                    {product.badge}
                  </Badge>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{product.name}</h3>

                  <div className="flex items-center gap-1 mb-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg">{product.price} so'm</span>
                    <Button size="sm" className="rounded-full w-8 h-8 p-0" onClick={(e) => e.preventDefault()}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
