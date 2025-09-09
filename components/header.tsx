"use client"

import { Search, ShoppingCart, User, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/contexts/cart-context"
import Link from "next/link"

export function Header() {
  const { state } = useCart()

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>Toshkent</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Bepul yetkazib berish</span>
            <span>24/7 qo'llab-quvvatlash</span>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center gap-4 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">T</span>
            </div>
            <div>
              <h1 className="font-bold text-xl text-foreground">TezKor</h1>
              <p className="text-xs text-muted-foreground">Yetkazib berish</p>
            </div>
          </Link>

          {/* Search */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Mahsulotlarni qidiring..."
                className="pl-10 h-12 bg-muted border-0 focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="hidden md:inline">Kirish</span>
            </Button>
            <Link href="/cart">
              <Button variant="ghost" size="sm" className="flex items-center gap-2 relative">
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden md:inline">Savat</span>
                {state.itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {state.itemCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
