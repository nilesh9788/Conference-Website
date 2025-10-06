import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Calendar, Users, Award, Presentation, Network, Brain, Wifi, ArrowRight, CheckCircle, Zap } from "lucide-react"
import { PieChart } from "lucide-react"
import { Tree } from "lucide-react"; // alternative for Leaf


export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-8 lg:py-10 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/iiitsurat.png')" }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div
          // className="absolute inset-0 opacity-10 bg-repeat"
          // style={{ backgroundImage: "url('/iiitsurat.png')", backgroundSize: "200px 200px" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(246,130,31,0.20),transparent_50%)] animate-pulse"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(246,130,31,0.12),transparent_50%)] animate-pulse delay-1000"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-10">
            {/* Date/Venue Capsule */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{"19th to 21st February, 2026 • IIIT Surat"}</span>
              </div>
            </div>

            {/* Conference Title */}
            <h1 className="text-3xl md:text-5xl font-bold text-balance leading-tight">
              <span className="text-white">{"International Conference on"}</span>
              <br />
              <span className="text-primary">{"Recent Advances "}</span>
              <span className="text-white">{"in "}</span>
              <span className="text-primary">{"Intelligent "}</span>
              <span className="text-white">{"and "}</span>
              <span className="text-primary">{"Sustainable "}</span>
              <br className="hidden md:block" />
              <span className="text-white">{"Technologies "}</span>
              <span className="text-primary">{"(RAIST 2026)"}</span>
            </h1>

            {/* Organizing Institutions Paragraph */}
            <p className="mx-auto max-w-3xl text-lg md:text-xl leading-relaxed text-gray-200">
              {
                "Organized by IIIT Surat in collaboration with IIT Gandhinagar and IIIT Vadodara under the flagship of the ANRF’s (Anusandhan National Research Foundation) PAIR (Partnerships for Accelerated Innovation and Research) programme."
              }
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="text-lg px-10 py-6 gradient-bg-primary transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_30px_rgba(246,130,31,0.25)]"
              >
                <Link href="/registration" className="flex items-center">
                  Register Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-lg px-10 py-6 border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 bg-transparent"
              >
                <Link href="/call-for-papers">{"Submit Paper"}</Link>
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* About the Conference Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-primary">About the Conference</h2>
              <p className="text-lg leading-relaxed text-gray-700" style={{ textAlign: "justify" }}>
                The International Conference on Recent Advances in Intelligent and Sustainable Technologies (RAIST 2026) aims to unite researchers, industry professionals, and academicians to discuss the latest breakthroughs in artificial intelligence, machine learning, sustainable computing, smart systems, and green technologies.
                The RAIST 2026 is scheduled to be held at the Indian Institute of Information Technology, Surat, Gujarat, India, from February 19-21, 2026. The conference will feature keynote talks, technical sessions, and industry interactions, offering a vibrant platform for sharing ideas and building collaborations. RAIST 2026 is committed to promoting innovation, sustainability, and intelligent solutions that shape a smarter and greener future.

              </p>
              
            </div>
           
          </div>
        </div>
      </section>

     {/* Conference Tracks */}
<section className="py-24 bg-white relative">
  <div className="container mx-auto px-4 relative z-10">
    <div className="text-center space-y-6 mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-black">Conference Tracks</h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        Explore cutting-edge research and innovations across three major technology domains
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Track 1: AI & Data Technologies */}
      <Card className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary/20 bg-white">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto mb-6 p-4 bg-primary rounded-2xl w-fit shadow-lg group-hover:shadow-xl transition-shadow">
            <Brain className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-black">AI & Data Technologies</CardTitle>
          <CardDescription className="text-gray-600 text-base">
            Intelligent algorithms, analytics, and computational techniques.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-gray-700 text-left">
            {[
              "Artificial Intelligence and Expert Systems",
              "Machine Learning and Deep Learning",
              "Data Science and Big Data Analytics",
              "Computer Vision and Digital Image Processing",
              "AI/ML in Healthcare and Biomedical Applications",
              "Natural Language Processing (NLP)",
              "Reinforcement Learning and Intelligent Agents",
              "Soft Computing and Hybrid Systems",
              "Explainable and Responsible AI"
            ].map((topic, i) => (
              <li key={i} className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Track 2: Smart Communication & Cyber-Physical Systems */}
      <Card className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary/20 bg-white">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto mb-6 p-4 bg-primary rounded-2xl w-fit shadow-lg group-hover:shadow-xl transition-shadow">
            <Network className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-black">Smart Communication & CPS</CardTitle>
          <CardDescription className="text-gray-600 text-base">
            Smart, connected, and secure systems for next-generation technologies.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-gray-700 text-left">
            {[
              "Internet of Things (IoT) and Smart Systems",
              "Intelligent Communication Networks (5G/6G)",
              "Edge, Fog, and Cloud Computing Architectures",
              "Blockchain for IoT and Secure Data Sharing",
              "Cybersecurity and Privacy in Smart Environments",
              "Robotics, Automation, and Control Systems",
              "Wireless Sensor Networks and Embedded Systems",
              "VLSI Circuits and System Design",
              "Digital Twins and Smart Infrastructure"
            ].map((topic, i) => (
              <li key={i} className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Track 3: Sustainable Energy & Emerging Technologies */}
      <Card className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary/20 bg-white">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto mb-6 p-4 bg-primary rounded-2xl w-fit shadow-lg group-hover:shadow-xl transition-shadow">
            <Zap className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-black">Sustainable Energy & Emerging Tech</CardTitle>
          <CardDescription className="text-gray-600 text-base">
            Energy-efficient systems and emerging technologies for sustainability.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-gray-700 text-left">
            {[
              "Sustainable and Renewable Energy Systems",
              "Green Computing and Energy-Aware ICT",
              "Smart Grids and Power Optimization",
              "Nanotechnology in Biomedical Applications",
              "Nanobiosensors and Intelligent Sensing",
              "Sustainable AI and Eco-friendly System Design",
              "Environmental Monitoring and Smart Agriculture",
              "Clean Energy Storage and Smart Distribution",
              "Sustainable Data Centers and Cloud Infrastructure"
            ].map((topic, i) => (
              <li key={i} className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  </div>
</section>



      {/* Key Dates */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black">Important Dates</h2>
            <p className="text-xl text-gray-600 leading-relaxed">Mark your calendar for these crucial deadlines</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white border-2 hover:border-primary/30">
                <CardHeader className="pb-6">
                  <CardTitle className="flex items-center space-x-3 text-xl">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-black">Paper Submission</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Paper Submission Open:</span>
                    <span className="font-bold text-black">20th October, 2025</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Full Paper Deadline:</span>
                    <span className="font-bold text-black"></span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 font-medium">Notification of Paper Acceptance: </span>
                    <span className="font-bold text-black"> 20th November, 2025</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white border-2 hover:border-primary/30">
                <CardHeader className="pb-6">
                  <CardTitle className="flex items-center space-x-3 text-xl">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-black">Registration</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Early Bird Registration:</span>
                    <span className="font-bold text-black">30th November, 2025</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Regular Registration:</span>
                    <span className="font-bold text-black">30th December, 2025</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 font-medium">Late Registration:</span>
                    <span className="font-bold text-black"></span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-black via-neutral-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(246,130,31,0.10),transparent_70%)]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white">Ready to Join RAIST 2026?</h2>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              Don't miss this opportunity to connect with leading researchers and industry experts. Register now and be
              part of the future of technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
              <Button
                asChild
                size="lg"
                className="text-lg px-10 py-6 bg-white text-black hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl"
              >
                <Link href="/registration">Register Now</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-lg px-10 py-6 border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 bg-transparent"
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
