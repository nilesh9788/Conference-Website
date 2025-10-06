import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Calendar } from "lucide-react"

interface ComingSoonProps {
  title: string
  description?: string
}

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <section className="min-h-[60vh] flex items-center justify-center py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto border-2 border-primary/20 shadow-lg">
          <CardContent className="pt-12 pb-12 text-center space-y-6">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl"></div>
                <div className="relative bg-primary/10 p-6 rounded-full">
                  <Clock className="h-16 w-16 text-primary" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Badge variant="secondary" className="text-sm px-4 py-1.5">
                <Calendar className="h-3.5 w-3.5 mr-1.5" />
                Coming Soon
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-balance">{title}</h1>
              {description && (
                <p className="text-xl text-muted-foreground text-balance max-w-lg mx-auto">{description}</p>
              )}
            </div>

            <div className="pt-6 border-t border-border max-w-md mx-auto">
              <p className="text-sm text-muted-foreground">
                This page is currently under development. Please check back soon for updates.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
