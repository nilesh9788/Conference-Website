import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ComingSoon title="Contact Us" description="Get in touch with our conference team for any inquiries" />
      <Footer />
    </div>
  )
}
