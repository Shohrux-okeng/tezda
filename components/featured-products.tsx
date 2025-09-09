"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Plus, Heart } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Yangi olma",
    price: "15,000",
    originalPrice: "20,000",
    rating: 4.8,
    reviews: 124,
    image: "/fresh-red-apples.png",
    badge: "Chegirma",
    discount: "25%",
  },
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

export function FeaturedProducts() {
  const { dispatch } = useCart()
  const [likedProducts, setLikedProducts] = useState<Set<number>>(new Set())

  const addToCart = (product: (typeof products)[0], e: React.MouseEvent) => {
    e.preventDefault()
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
    })
  }

  const toggleLike = (productId: number, e: React.MouseEvent) => {
    e.preventDefault()
    setLikedProducts((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(productId)) {
        newSet.delete(productId)
      } else {
        newSet.add(productId)
      }
      return newSet
    })
  }

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="h-4 w-4 fill-current" />
            <span>Eng mashhur</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-balance">Mashhur mahsulotlar</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Mijozlarimiz eng ko'p sotib olgan va yoqtirgan mahsulotlar
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <Link key={product.id} href={`/product/${product.id}`}>
              <Card
                className="group hover:shadow-large transition-all duration-500 overflow-hidden cursor-pointer hover-lift animate-scale-in border-0 shadow-soft"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <Badge
                    className={`absolute top-4 left-4 shadow-medium ${
                      product.badge === "Chegirma"
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-background/90 text-foreground backdrop-blur-sm"
                    }`}
                  >
                    {product.badge}
                  </Badge>

                  {product.discount && (
                    <Badge className="absolute top-4 right-4 gradient-primary text-white shadow-medium">
                      -{product.discount}
                    </Badge>
                  )}

                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-background"
                    onClick={(e) => toggleLike(product.id, e)}
                    style={{ right: product.discount ? "4rem" : "1rem" }}
                  >
                    <Heart
                      className={`h-4 w-4 ${likedProducts.has(product.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
                    />
                  </Button>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors duration-300 text-balance">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-sm">{product.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">({product.reviews} baho)</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xl text-primary">{product.price} so'm</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">{product.originalPrice} so'm</span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      className="rounded-full w-10 h-10 p-0 gradient-primary hover:shadow-medium transition-all duration-300 hover:scale-110"
                      onClick={(e) => addToCart(product, e)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="px-8 py-4 text-lg bg-background/80 backdrop-blur-sm hover:bg-background transition-all duration-300 hover:shadow-medium"
          >
            Barcha mahsulotlarni ko'rish
          </Button>
        </div>
      </div>
    </section>
  )
}
