import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export default function RegistrationPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ComingSoon
        title="Registration"
        description="Secure your spot at RAIST 2026 and join the global technology community"
      />
      <Footer />
    </div>
  )
}
