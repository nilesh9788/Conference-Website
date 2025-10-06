import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export default function CallForPapersPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ComingSoon
        title="Call for Papers"
        description="Submit your cutting-edge research and join the global technology conversation"
      />
      <Footer />
    </div>
  )
}
