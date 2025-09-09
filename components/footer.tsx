import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">T</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">TezKor</h3>
                <p className="text-sm text-muted-foreground">Yetkazib berish</p>
              </div>
            </div>
            <p className="text-muted-foreground">
              Eng tez va ishonchli yetkazib berish xizmati. Sifatli mahsulotlar, qulay narxlar.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Tezkor havolalar</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Biz haqimizda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Yetkazib berish
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  To'lov usullari
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Qaytarish
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-semibold">Kategoriyalar</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Mevalar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Sabzavotlar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Sut mahsulotlari
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Go'sht
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Aloqa</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+998 90 123 45 67</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@tezkor.uz</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Toshkent, O'zbekiston</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 TezKor. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}
