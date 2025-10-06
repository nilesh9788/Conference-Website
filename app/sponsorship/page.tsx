import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export default function SponsorshipPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ComingSoon
        title="Sponsorship Opportunities"
        description="Partner with us and connect with leading researchers and industry professionals"
      />
      <Footer />
    </div>
  )
}
