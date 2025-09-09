import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { OrderSuccess } from "@/components/order-success"

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <OrderSuccess />
      </main>
      <Footer />
    </div>
  )
}
