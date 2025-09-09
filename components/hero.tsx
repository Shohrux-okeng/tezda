import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, Truck, Star, Shield } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero"></div>
      <div className="absolute inset-0 opacity-40">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%2315803d' fillOpacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        ></div>
      </div>

      <div className="relative py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border border-primary/30">
                <Star className="h-4 w-4 fill-current" />
                <span>4.9 yulduz • 10,000+ mijoz</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-balance leading-tight">
                Bepul yetkazib berish
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent block">
                  30 daqiqada
                </span>
              </h1>

              <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-lg">
                Birinchi buyurtmani bepul yetkazib beramiz. Eng sifatli mahsulotlar, eng tez yetkazib berish xizmati.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="text-lg px-8 py-4 gradient-primary hover:shadow-medium transition-all duration-300 hover:scale-105"
                >
                  Buyurtma berish
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-4 bg-background/80 backdrop-blur-sm hover:bg-background transition-all duration-300"
                >
                  Katalogni ko'rish
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
                <div className="flex items-center gap-3 p-4 bg-background/60 backdrop-blur-sm rounded-2xl shadow-soft">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Tez yetkazish</p>
                    <p className="text-xs text-muted-foreground">30 daqiqada</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-background/60 backdrop-blur-sm rounded-2xl shadow-soft">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Truck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Bepul yetkazish</p>
                    <p className="text-xs text-muted-foreground">Birinchi buyurtma</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-background/60 backdrop-blur-sm rounded-2xl shadow-soft">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Sifat kafolati</p>
                    <p className="text-xs text-muted-foreground">100% kafolat</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative animate-slide-up">
              <div className="relative">
                <div className="bg-gradient-to-br from-card to-background rounded-3xl p-8 shadow-large hover-lift">
                  <img
                    src="/fresh-food-delivery-illustration-with-vegetables-a.jpg"
                    alt="Yetkazib berish xizmati"
                    className="w-full h-auto rounded-2xl"
                  />
                </div>

                <div className="absolute -bottom-6 -left-6 glass-effect rounded-2xl p-6 shadow-medium animate-scale-in">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 gradient-primary rounded-full flex items-center justify-center">
                      <Truck className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Tez yetkazib berish</p>
                      <p className="text-sm text-muted-foreground">30 daqiqada yetkazamiz</p>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute -top-4 -right-4 glass-effect rounded-2xl p-4 shadow-medium animate-scale-in"
                  style={{ animationDelay: "0.2s" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 bg-primary rounded-full border-2 border-background"></div>
                      <div className="w-8 h-8 bg-secondary rounded-full border-2 border-background"></div>
                      <div className="w-8 h-8 bg-accent rounded-full border-2 border-background"></div>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">10,000+</p>
                      <p className="text-xs text-muted-foreground">Baxtli mijozlar</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/4 -right-8 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-1/4 -left-8 w-16 h-16 bg-secondary/10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
