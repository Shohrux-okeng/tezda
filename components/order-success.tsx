"use client"

import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Clock, MapPin, Phone, Home } from "lucide-react"
import Link from "next/link"

export function OrderSuccess() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId") || "TK123456"

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold mb-4 text-green-600">Buyurtma muvaffaqiyatli qabul qilindi!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Sizning buyurtmangiz #{orderId} muvaffaqiyatli ro'yxatga olindi va tez orada yetkazib beriladi.
        </p>

        {/* Order Details */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h3 className="font-bold text-xl mb-6">Buyurtma ma'lumotlari</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-1">Yetkazib berish vaqti</h4>
                <p className="text-sm text-muted-foreground">30-45 daqiqa</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-1">Yetkazib berish</h4>
                <p className="text-sm text-muted-foreground">Sizning manzilingizga</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-1">Aloqa</h4>
                <p className="text-sm text-muted-foreground">Kuryer siz bilan bog'lanadi</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Order Status */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h3 className="font-bold text-xl mb-6">Buyurtma holati</h3>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-green-700">Buyurtma qabul qilindi</p>
                  <p className="text-sm text-green-600">Hozir</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="w-8 h-8 bg-muted border-2 border-dashed border-muted-foreground rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-muted-foreground">2</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-muted-foreground">Tayyorlanmoqda</p>
                  <p className="text-sm text-muted-foreground">5-10 daqiqa</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="w-8 h-8 bg-muted border-2 border-dashed border-muted-foreground rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-muted-foreground">3</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-muted-foreground">Yo'lda</p>
                  <p className="text-sm text-muted-foreground">20-30 daqiqa</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="w-8 h-8 bg-muted border-2 border-dashed border-muted-foreground rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-muted-foreground">4</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-muted-foreground">Yetkazib berildi</p>
                  <p className="text-sm text-muted-foreground">30-45 daqiqa</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto">
              <Home className="h-4 w-4 mr-2" />
              Bosh sahifaga qaytish
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
            <Phone className="h-4 w-4 mr-2" />
            Qo'llab-quvvatlash
          </Button>
        </div>

        {/* Additional Info */}
        <div className="mt-12 p-6 bg-muted/50 rounded-lg">
          <h4 className="font-semibold mb-2">Muhim ma'lumot</h4>
          <p className="text-sm text-muted-foreground">
            Buyurtmangiz haqida SMS orqali xabar beramiz. Kuryer yetib borganda telefon qo'ng'irog'i qiladi.
            Savollaringiz bo'lsa, qo'llab-quvvatlash xizmatiga murojaat qiling.
          </p>
        </div>
      </div>
    </div>
  )
}
