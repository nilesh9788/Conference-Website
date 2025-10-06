import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function HomeAboutSection() {
  return (
    <section aria-labelledby="about-conference-title" className="w-full bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div className="mb-8 flex items-center gap-3">
          <Badge className="rounded-full bg-(--color-primary) text-white px-3 py-1">About</Badge>
          <p className="text-sm text-muted-foreground">Learn more about the vision and scope</p>
        </div>

        <h2
          id="about-conference-title"
          className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
        >
          About the Conference
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
          RAIST 2026 brings together researchers, practitioners, and industry leaders to share advances in intelligent
          and sustainable technologies. Hosted by IIIT Surat in collaboration with partner institutes, the conference
          features keynote talks, technical sessions, workshops, and opportunities for collaboration.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Card className="rounded-xl border border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Theme</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Intelligent systems, data-driven sustainability, smart infrastructure, and responsible AI.
            </CardContent>
          </Card>

          <Card className="rounded-xl border border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Dates & Venue</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              19–21 February, 2026 · IIIT Surat Campus
            </CardContent>
          </Card>

          <Card className="rounded-xl border border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Organizers</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              IIIT Surat with collaborating institutions and industry partners.
            </CardContent>
          </Card>

          <Card className="rounded-xl border border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Who Should Attend</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Researchers, students, and professionals exploring intelligent and sustainable tech applications.
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="/registration"
            className="inline-flex h-10 items-center justify-center rounded-full bg-(--color-primary) px-5 text-sm font-medium text-white transition-colors hover:opacity-95"
          >
            Register now
          </a>
          <a
            href="/call-for-papers"
            className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background px-5 text-sm font-medium text-foreground hover:bg-muted"
          >
            Submit paper
          </a>
        </div>
      </div>
    </section>
  )
}
