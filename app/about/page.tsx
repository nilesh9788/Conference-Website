import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building, Users, Award, Globe, Calendar, MapPin, Target, Eye, Heart } from "lucide-react"
import Link from "next/link"

const stats = [
  { icon: Users, label: "Expected Attendees", value: "500+" },
  { icon: Globe, label: "Countries", value: "40+" },
  { icon: Award, label: "Paper Submissions", value: "200+" },
  { icon: Building, label: "Industry Partners", value: "25+" },
]

const objectives = [
  {
    icon: Target,
    title: "Knowledge Exchange",
    description:
      "Facilitate the exchange of cutting-edge research and innovative ideas among academics, researchers, and industry professionals.",
  },
  {
    icon: Users,
    title: "Networking Opportunities",
    description:
      "Create meaningful connections between participants from diverse backgrounds and geographical locations.",
  },
  {
    icon: Award,
    title: "Research Excellence",
    description:
      "Recognize and celebrate outstanding research contributions through our peer-review process and awards program.",
  },
  {
    icon: Globe,
    title: "Global Collaboration",
    description: "Foster international collaboration and partnerships in technology research and development.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 relative">
        <div
          className="absolute inset-0 opacity-5 bg-repeat"
          style={{
            backgroundImage: "url('/indian-cultural-pattern.jpg')",
            backgroundSize: "250px 250px",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">About RAIST 2026</h1>
            <p className="text-xl text-muted-foreground text-balance">
              Organized by IIIT Surat in collaboration with IIT Gandhinagar and IIIT Vadodara under the flagship of the ANRF's (Anusandhan National Research Foundation) PAIR (Partnerships for Accelerated Innovation and Research) programme
            </p>
          </div>
        </div>
      </section>

      {/* Conference Overview */}
      <section className="py-20 relative">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
          style={{
            backgroundImage: "url('/indian-tech-campus-hero.jpg')",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Conference Overview</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  RAIST 2025 is a premier international conference that serves as a platform for researchers,
                  academicians, and industry professionals to present their latest findings and innovations in the
                  rapidly evolving fields of Artificial Intelligence, Networking, and Internet of Things.
                </p>
                <p>
                  Our conference features three main tracks covering the most significant areas of technological
                  advancement: AI and Machine Learning, Networking and Security, and IoT and Smart Systems. Each track
                  is designed to showcase cutting-edge research and facilitate meaningful discussions about the future
                  of technology.
                </p>
                <p>
                  With a focus on both theoretical foundations and practical applications, RAIST 2025 provides an ideal
                  environment for knowledge exchange, collaboration, and networking among participants from diverse
                  backgrounds and geographical locations.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-card/50 relative">
        <div
          className="absolute inset-0 opacity-5 bg-repeat"
          style={{
            backgroundImage: "url('/indian-cultural-pattern.jpg')",
            backgroundSize: "200px 200px",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  To advance the frontiers of technology by bringing together the global research community to share
                  knowledge, foster innovation, and build collaborative networks that drive technological progress for
                  the benefit of society.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  To be the leading international platform for technology research dissemination, creating a world where
                  cutting-edge research in AI, networking, and IoT translates into innovative solutions that address
                  global challenges.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Conference Objectives */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Conference Objectives</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              RAIST 2026 is designed to achieve several key objectives that benefit the global technology community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {objectives.map((objective, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <objective.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{objective.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{objective.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Host Institution */}
      <section className="py-20 bg-card/50 relative">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
          style={{
            backgroundImage: "url('/indian-university-building.jpg')",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-card-foreground">Host Institution</h2>
              <p className="text-lg text-muted-foreground">
              RAIST 2026 is proudly hosted by Indian Institute of Technology
              </p>
            </div>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Building className="h-8 w-8 text-primary" />
                      <h3 className="text-2xl font-bold text-card-foreground">Indian Institute of Technology</h3>
                    </div>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        Indian Institute of Technology is a leading institution in technology education and research,
                        with a strong focus on artificial intelligence, computer networks, and emerging technologies.
                        Established in 1985, the university has been at the forefront of technological innovation in
                        India for over three decades.
                      </p>
                      <p>
                        The university's state-of-the-art facilities, including advanced research laboratories and
                        modern conference venues, provide the perfect setting for RAIST 2026. Our campus offers
                        excellent accessibility, accommodation options, and networking spaces for all participants.
                      </p>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>Kholvad Campus Kamrej, Surat - 394190, Gujarat</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <img
                      src="/director.png"
                      alt="Indian Institute of Technology Campus"
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">650+</div>
                        <div className="text-sm text-muted-foreground">Students</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">45+</div>
                        <div className="text-sm text-muted-foreground">Faculty</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

     

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Join Us at RAIST 2026</h2>
            <p className="text-xl opacity-90">
              Be part of this inaugural conference and help shape the future of technology research collaboration
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="text-lg px-8">
                <Link href="/registration">Register Now</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Link href="/call-for-papers">Submit Your Research</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
