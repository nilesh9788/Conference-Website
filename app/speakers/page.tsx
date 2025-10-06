import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export default function SpeakersPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ComingSoon title="Speakers" description="Meet our distinguished keynote speakers and industry experts" />
      <Footer />
    </div>
  )
}
