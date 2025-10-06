import Link from "next/link"
import { Mail, Phone, MapPin, Calendar, Users, Award, Sparkles, Globe, Twitter, Linkedin, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Conference Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground">RAIST 2026</span>
                <span className="text-xs text-muted-foreground font-medium">Intelligent and Sustainable Technologies</span>
              </div> 
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              International Conference on Recent Advances in Intelligent and Sustainable Technologies
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="p-1 rounded bg-secondary text-secondary-foreground">
                  <Calendar className="h-4 w-4" />
                </div>
                <span>19th to 21st February, 2026</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="p-1 rounded bg-secondary text-secondary-foreground">
                  <MapPin className="h-4 w-4" />
                </div>
                <span>Indian Institute of Information Technology, Surat, Kholvad Campus Kamrej, Surat - 394190, Gujarat Phone: 02621-298060 Email: office@iiitsurat.ac.in</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-foreground">Quick Links</h3>
            <div className="space-y-3">
              <Link
                href="/registration"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Registration
              </Link>
              <Link
                href="/call-for-papers"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Call for Papers
              </Link>
              <Link
                href="/schedule"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Schedule
              </Link>
              <Link
                href="/speakers"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Speakers
              </Link>
              <Link
                href="/sponsorship"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Sponsorship
              </Link>
            </div>
          </div>

          {/* Conference Tracks */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-foreground">Conference Tracks</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="p-1 rounded bg-secondary text-secondary-foreground">
                  <Users className="h-4 w-4" />
                </div>
                <span>AI & Data Technologies</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="p-1 rounded bg-secondary text-secondary-foreground">
                  <Globe className="h-4 w-4" />
                </div>
                <span>Smart Communication & CPS</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="p-1 rounded bg-secondary text-secondary-foreground">
                  <Users className="h-4 w-4" />
                </div>
                <span>Sustainable Energy & Emerging Tech</span>
              </div>
             
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-foreground">Contact & Follow</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="p-1 rounded bg-secondary text-secondary-foreground">
                  <Mail className="h-4 w-4" />
                </div>
                <span>office@iiitsurat.ac.in</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="p-1 rounded bg-secondary text-secondary-foreground">
                  <Phone className="h-4 w-4" />
                </div>
                <span>02621-298060</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <div className="p-1 rounded bg-secondary text-secondary-foreground mt-0.5">
                  <MapPin className="h-4 w-4" />
                </div>
                <span>
                  Kholvad Campus Kamrej, Surat - 394190, Gujarat
                </span>
              </div>
            </div>

           
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 RAIST Conference. All rights reserved. |
            <span className="text-primary ml-1">Developed and Managed by IIIT Surat students</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
