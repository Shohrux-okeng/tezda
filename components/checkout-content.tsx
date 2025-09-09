"use client"

import { useState } from "react"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, MapPin, Clock, CreditCard, Wallet, Truck } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface OrderForm {
  firstName: string
  lastName: string
  phone: string
  email: string
  address: string
  apartment: string
  city: string
  notes: string
  deliveryTime: string
  paymentMethod: string
}

export function CheckoutContent() {
  const { state, dispatch } = useCart()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<OrderForm>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    apartment: "",
    city: "Toshkent",
    notes: "",
    deliveryTime: "asap",
    paymentMethod: "cash",
  })

  const formatPrice = (price: number) => {
    return price.toLocaleString("uz-UZ") + " so'm"
  }

  const handleInputChange = (field: keyof OrderForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmitOrder = async () => {
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate order ID
    const orderId = Math.random().toString(36).substr(2, 9).toUpperCase()

    // Clear cart
    dispatch({ type: "CLEAR_CART" })

    // Redirect to success page
    router.push(`/order-success?orderId=${orderId}`)
  }

  const isFormValid = formData.firstName && formData.lastName && formData.phone && formData.address

  if (state.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4">Savat bo'sh</h2>
          <p className="text-muted-foreground mb-8">Buyurtma berish uchun avval mahsulotlarni savatga qo'shing.</p>
          <Link href="/">
            <Button size="lg">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Xaridni boshlash
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-8">
        <Link href="/cart" className="text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="text-3xl font-bold">Buyurtma berish</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                Shaxsiy ma'lumotlar
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">Ism *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    placeholder="Ismingizni kiriting"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Familiya *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    placeholder="Familiyangizni kiriting"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Telefon raqam *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+998 90 123 45 67"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="email@example.com"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                Yetkazib berish ma'lumotlari
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="city">Shahar</Label>
                <Input id="city" value={formData.city} onChange={(e) => handleInputChange("city", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="address">Manzil *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Ko'cha, uy raqami"
                />
              </div>
              <div>
                <Label htmlFor="apartment">Kvartira/Ofis</Label>
                <Input
                  id="apartment"
                  value={formData.apartment}
                  onChange={(e) => handleInputChange("apartment", e.target.value)}
                  placeholder="Kvartira, ofis, qavat"
                />
              </div>
              <div>
                <Label htmlFor="notes">Qo'shimcha izoh</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  placeholder="Kuryer uchun qo'shimcha ma'lumot"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Delivery Time */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
                Yetkazib berish vaqti
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.deliveryTime}
                onValueChange={(value) => handleInputChange("deliveryTime", value)}
              >
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="asap" id="asap" />
                  <Label htmlFor="asap" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Clock className="h-4 w-4" />
                    <div>
                      <p className="font-medium">Imkon qadar tez</p>
                      <p className="text-sm text-muted-foreground">30-45 daqiqa ichida</p>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="scheduled" id="scheduled" />
                  <Label htmlFor="scheduled" className="flex items-center gap-2 cursor-pointer flex-1">
                    <MapPin className="h-4 w-4" />
                    <div>
                      <p className="font-medium">Belgilangan vaqtda</p>
                      <p className="text-sm text-muted-foreground">Sizga qulay vaqtni tanlang</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  4
                </div>
                To'lov usuli
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.paymentMethod}
                onValueChange={(value) => handleInputChange("paymentMethod", value)}
              >
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="cash" id="cash" />
                  <Label htmlFor="cash" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Wallet className="h-4 w-4" />
                    <div>
                      <p className="font-medium">Naqd pul</p>
                      <p className="text-sm text-muted-foreground">Yetkazib berganda to'lash</p>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                    <CreditCard className="h-4 w-4" />
                    <div>
                      <p className="font-medium">Plastik karta</p>
                      <p className="text-sm text-muted-foreground">Online to'lov</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Buyurtma xulosasi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Order Items */}
              <div className="space-y-3">
                {state.items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} × {item.price} so'm
                      </p>
                    </div>
                    <div className="text-sm font-medium">
                      {formatPrice(Number.parseInt(item.price.replace(/,/g, "")) * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Pricing */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Mahsulotlar ({state.itemCount} ta):</span>
                  <span>{formatPrice(state.total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Yetkazib berish:</span>
                  <span className="text-primary">Bepul</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Xizmat haqi:</span>
                  <span>0 so'm</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-center font-bold text-lg">
                <span>Jami:</span>
                <span className="text-primary">{formatPrice(state.total)}</span>
              </div>

              {/* Delivery Info */}
              <div className="bg-muted/50 p-3 rounded-lg">
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="h-4 w-4 text-primary" />
                  <span className="font-medium">Yetkazib berish:</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">30-45 daqiqa ichida yetkazib beramiz</p>
              </div>

              <Button size="lg" className="w-full" onClick={handleSubmitOrder} disabled={!isFormValid || isSubmitting}>
                {isSubmitting ? "Buyurtma berilmoqda..." : `${formatPrice(state.total)} - Buyurtma berish`}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Buyurtma berish orqali siz{" "}
                <Link href="/terms" className="text-primary hover:underline">
                  foydalanish shartlari
                </Link>{" "}
                bilan rozisiz
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
