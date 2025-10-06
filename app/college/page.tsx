import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export default function CollegePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ComingSoon title="About the Venue" description="Discover our world-class facilities and conference venue" />
      <Footer />
    </div>
  )
}
