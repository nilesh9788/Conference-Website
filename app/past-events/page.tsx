import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export default function PastEventsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ComingSoon title="Past Events" description="View our conference history and event archives" />
      <Footer />
    </div>
  )
}
