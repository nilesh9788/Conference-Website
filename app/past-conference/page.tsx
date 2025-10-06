import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export default function PastConferencePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ComingSoon title="Past Conference" description="Explore highlights and memories from previous conferences" />
      <Footer />
    </div>
  )
}
