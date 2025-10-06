import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export default function SchedulePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ComingSoon
        title="Conference Schedule"
        description="View the detailed program with sessions, keynotes, and workshops"
      />
      <Footer />
    </div>
  )
}
