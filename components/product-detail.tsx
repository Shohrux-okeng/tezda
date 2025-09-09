"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Star, Heart, Share2, Minus, Plus, ShoppingCart, ArrowLeft, Truck, Shield, RotateCcw } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"

const productData = {
  "1": {
    id: 1,
    name: "Yangi olma",
    price: "15,000",
    originalPrice: "20,000",
    rating: 4.8,
    reviews: 124,
    images: ["/fresh-red-apples.png", "/fresh-red-apples.png", "/fresh-red-apples.png"],
    badge: "Chegirma",
    discount: "25%",
    description:
      "Eng sifatli va yangi olma. Tabiiy sharoitda o'stirilgan, vitaminlarga boy. Har kuni iste'mol qilish uchun juda foydali.",
    features: ["100% tabiiy", "Vitaminlarga boy", "Yangi yig'ilgan", "Pestitsidsiz"],
    weight: "1 kg",
    origin: "Farg'ona viloyati",
    shelfLife: "2 hafta",
    category: "Mevalar",
  },
  "2": {
    id: 2,
    name: "Organik banan",
    price: "12,000",
    rating: 4.9,
    reviews: 89,
    images: ["/organic-bananas.png", "/organic-bananas.png", "/organic-bananas.png"],
    badge: "Organik",
    description:
      "Organik usulda yetishtirilen banan. Kaliy va vitaminlarga boy, sport bilan shug'ullanuvchilar uchun ideal.",
    features: ["Organik sertifikat", "Kaliyga boy", "Energiya beradi", "Tabiiy tatli"],
    weight: "1 kg",
    origin: "Ekvador",
    shelfLife: "1 hafta",
    category: "Mevalar",
  },
  "3": {
    id: 3,
    name: "Yangi non",
    price: "8,000",
    rating: 4.7,
    reviews: 156,
    images: ["/fresh-bread-loaf.png", "/fresh-bread-loaf.png", "/fresh-bread-loaf.png"],
    badge: "Yangi",
    description: "Har kuni yangi pishirilgan non. Yumshoq va mazali, oilangiz uchun eng yaxshi tanlov.",
    features: ["Har kuni yangi", "Yumshoq", "Tabiiy ingredientlar", "Konservantlarsiz"],
    weight: "500g",
    origin: "Mahalliy ishlab chiqarish",
    shelfLife: "3 kun",
    category: "Non mahsulotlari",
  },
  "4": {
    id: 4,
    name: "Sut mahsulotlari",
    price: "25,000",
    rating: 4.6,
    reviews: 67,
    images: ["/dairy-products-milk-cheese.jpg", "/dairy-products-milk-cheese.jpg", "/dairy-products-milk-cheese.jpg"],
    badge: "Mashhur",
    description: "Sifatli sut mahsulotlari to'plami. Oq sir, sut va qaymoq. Oilangiz uchun zarur oqsillar manbai.",
    features: ["Sifatli sut", "Oqsilga boy", "Yangi mahsulot", "Tabiiy ta'm"],
    weight: "1 kg",
    origin: "Mahalliy ferma",
    shelfLife: "1 hafta",
    category: "Sut mahsulotlari",
  },
}

interface ProductDetailProps {
  productId: string
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const product = productData[productId as keyof typeof productData]
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const { dispatch } = useCart()

  if (!product) {
    return <div className="container mx-auto px-4 py-8">Mahsulot topilmadi</div>
  }

  const handleQuantityChange = (change: number) => {
    setQuantity(Math.max(1, quantity + change))
  }

  const addToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({
        type: "ADD_ITEM",
        payload: {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          weight: product.weight,
        },
      })
    }
    setQuantity(1)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" />
          Bosh sahifa
        </Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl bg-muted">
            <img
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-96 object-cover"
            />
            {product.discount && (
              <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground text-lg px-3 py-1">
                -{product.discount}
              </Badge>
            )}
          </div>

          <div className="flex gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedImage === index ? "border-primary" : "border-border"
                }`}
              >
                <img src={image || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={product.badge === "Chegirma" ? "destructive" : "secondary"}>{product.badge}</Badge>
            </div>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{product.rating}</span>
              </div>
              <span className="text-muted-foreground">({product.reviews} baho)</span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-primary">{product.price} so'm</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">{product.originalPrice} so'm</span>
              )}
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-2">Tavsif</h3>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Xususiyatlari</h3>
            <div className="grid grid-cols-2 gap-2">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Og'irligi:</span>
                  <span className="ml-2 font-medium">{product.weight}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Kelib chiqishi:</span>
                  <span className="ml-2 font-medium">{product.origin}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Saqlash muddati:</span>
                  <span className="ml-2 font-medium">{product.shelfLife}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Kategoriya:</span>
                  <span className="ml-2 font-medium">{product.category}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="font-medium">Miqdor:</span>
              <div className="flex items-center border rounded-lg">
                <Button variant="ghost" size="sm" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <Button variant="ghost" size="sm" onClick={() => handleQuantityChange(1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 h-12 text-lg" size="lg" onClick={addToCart}>
                <ShoppingCart className="h-5 w-5 mr-2" />
                Savatga qo'shish
              </Button>
              <Button variant="outline" size="lg" className="h-12 bg-transparent" onClick={() => setIsLiked(!isLiked)}>
                <Heart className={`h-5 w-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
              </Button>
              <Button variant="outline" size="lg" className="h-12 bg-transparent">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Delivery Info */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Bepul yetkazib berish</p>
                    <p className="text-sm text-muted-foreground">50,000 so'mdan yuqori buyurtmalar uchun</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Sifat kafolati</p>
                    <p className="text-sm text-muted-foreground">100% sifat kafolati</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Qaytarish</p>
                    <p className="text-sm text-muted-foreground">24 soat ichida qaytarish mumkin</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
