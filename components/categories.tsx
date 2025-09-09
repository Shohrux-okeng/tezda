import { Card, CardContent } from "@/components/ui/card"
import { Apple, Coffee, Pizza, ShoppingBag, Utensils, Cake } from "lucide-react"

const categories = [
  {
    name: "Mevalar",
    icon: Apple,
    color: "bg-red-100 text-red-600",
    count: "500+ mahsulot",
  },
  {
    name: "Ichimliklar",
    icon: Coffee,
    color: "bg-amber-100 text-amber-600",
    count: "200+ mahsulot",
  },
  {
    name: "Fast Food",
    icon: Pizza,
    color: "bg-orange-100 text-orange-600",
    count: "150+ mahsulot",
  },
  {
    name: "Oziq-ovqat",
    icon: ShoppingBag,
    color: "bg-green-100 text-green-600",
    count: "1000+ mahsulot",
  },
  {
    name: "Restoran",
    icon: Utensils,
    color: "bg-blue-100 text-blue-600",
    count: "50+ restoran",
  },
  {
    name: "Shirinliklar",
    icon: Cake,
    color: "bg-pink-100 text-pink-600",
    count: "300+ mahsulot",
  },
]

export function Categories() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Kategoriyalar</h2>
          <p className="text-muted-foreground text-lg">Eng mashhur kategoriyalardan tanlang</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Card key={category.name} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div
                  className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                >
                  <category.icon className="h-8 w-8" />
                </div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
