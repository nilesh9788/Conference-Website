import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Building, MapPin, Linkedin, Globe } from "lucide-react";
import Link from "next/link";

const patron = [
  {
    name: "Prof. Rajeev Shorey, Director",
 //   title: "Patron",
    organization: "Indian Institute of Information Technology, Surat",
    location: "Surat, Gujarat, India",
    image: "/director.png",
  //  bio: "Ph.D, Fellow - Indian National Academy of Engineering (INAE), Fellow - The Institution of Engineering and Technology (IET), United Kingdom (2021), Distinguished Scientist, ACM",
    email: "director@iiitsurat.ac.in",
    linkedin: "#",
    website: "#",
  },
  {
    name: "Prof. Rajat Moona, Director",
  //  title: "Patron",
    organization: "Indian Institute of Technology, Gandhinagar",
    location: "Gnadhinagar, Gujarat, India",
    image: "/Prof. Rajat Moona,.jpg",
 //   bio: "Prof Rajat Moona is currently heading IIT Gandhinagar as Director. Before joining IIT Gandhinagar, he had served as Director of IIT Bhilai and Director General of the Centre for Development of Advanced Computing (C-DAC). ",
    email: "director@iitgn.ac.in",
    linkedin: "#",
    website: "#",
  },
  {
    name: "Prof. Dharmendra Singh, Director",
 //   title: "Patron",
    organization: "Indian Institute of Information Technology, Vadodara",
    location: "Vadodara, Gujarat, India",
    image: "/Prof_Dharmendra_Singh.jpeg",
    //bio: "Director, Indian Institute of Information Technology Vadodara and prior to this he is Senior Professor in Electronics and Communication Engineering Department, Indian Institute of Technology Roorkee, Roorkee, India and Joint Faculty and Former Head of Department of Computer Science and Engineering, Indian Institute of Technology Roorkee, Roorkee, India.",
    email: "directorhttps@iiitvadodara.ac.in/",
    linkedin: "#",
    website: "#",
  },
];

// const technicalCommittee = [
//   {
//     name: "Prof. David Brown",
//     title: "AI Track Chair",
//     organization: "Stanford University",
//     location: "California, USA",
//     image: "/professional-man-professor-ai-track.jpg",
//     expertise: ["Machine Learning", "Deep Learning"],
//   },
//   {
//     name: "Dr. Jennifer Lee",
//     title: "Networking Track Chair",
//     organization: "MIT",
//     location: "Massachusetts, USA",
//     image: "/professional-woman-professor-networking.jpg",
//     expertise: ["Network Security", "5G Networks"],
//   },
//   {
//     name: "Prof. Ahmed Al-Rashid",
//     title: "IoT Track Chair",
//     organization: "University of Oxford",
//     location: "Oxford, UK",
//     image: "/professional-man-professor-iot-track.jpg",
//     expertise: ["Internet of Things", "Smart Cities"],
//   },
//   {
//     name: "Dr. Sophie Martin",
//     title: "Workshop Chair",
//     organization: "INRIA",
//     location: "Paris, France",
//     image: "/professional-woman-researcher-workshop-chair.jpg",
//     expertise: ["Computer Vision", "Robotics"],
//   },
//   {
//     name: "Prof. Hiroshi Tanaka",
//     title: "Demo Chair",
//     organization: "University of Tokyo",
//     location: "Tokyo, Japan",
//     image: "/professional-man-professor-demo-chair.jpg",
//     expertise: ["Human-Computer Interaction", "AR/VR"],
//   },
//   {
//     name: "Dr. Elena Petrov",
//     title: "Publicity Chair",
//     organization: "Moscow State University",
//     location: "Moscow, Russia",
//     image: "/professional-woman-professor-publicity-chair.jpg",
//     expertise: ["Distributed Systems", "Cloud Computing"],
//   },
// ]

// const reviewBoard = [
//   { name: "Prof. Michael Chen", organization: "UC Berkeley", country: "USA" },
//   {
//     name: "Dr. Anna Kowalski",
//     organization: "University of Warsaw",
//     country: "Poland",
//   },
//   {
//     name: "Prof. Carlos Rodriguez",
//     organization: "Universidad Politécnica de Madrid",
//     country: "Spain",
//   },
//   { name: "Dr. Raj Patel", organization: "IIT Bombay", country: "India" },
//   {
//     name: "Prof. Sarah Thompson",
//     organization: "University of Melbourne",
//     country: "Australia",
//   },
//   {
//     name: "Dr. Hans Mueller",
//     organization: "Technical University of Munich",
//     country: "Germany",
//   },
//   {
//     name: "Prof. Yuki Yamamoto",
//     organization: "Kyoto University",
//     country: "Japan",
//   },
//   {
//     name: "Dr. Fatima Al-Zahra",
//     organization: "King Saud University",
//     country: "Saudi Arabia",
//   },
//   {
//     name: "Prof. Jean Dubois",
//     organization: "Sorbonne University",
//     country: "France",
//   },
//   {
//     name: "Dr. Marco Rossi",
//     organization: "Politecnico di Milano",
//     country: "Italy",
//   },
//   {
//     name: "Prof. Liu Wei",
//     organization: "Tsinghua University",
//     country: "China",
//   },
//   {
//     name: "Dr. Olga Ivanova",
//     organization: "Lomonosov Moscow State University",
//     country: "Russia",
//   },
// ];
const volunteer = [
    /*{name: "Dr. Reema Patel", 
    organization: "Assistant Professor - CSE, IIIT Surat", 
    country: "Surat" },
    { name: "Dr. Sachin Dattatraya Patil", 
    organization: "Assistant Professor - CSE, IIIT Surat", 
    country: "Surat" }*/,
];

export default function CommitteePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">
              Organizing Committee
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Meet the dedicated team of experts organizing RAIST 2026
            </p>
          </div>
        </div>
      </section>

      {/* patron */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Patrons</h2>
          </div>

          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {patron.map((member, index) => (
                <Card
                  key={index}
                  className="w-96 mx-auto h-full flex flex-col text-center hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="mx-auto mb-4">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-24 h-24 rounded-full object-cover mx-auto"
                      />
                    </div>
                    <CardTitle className="text-lg font-semibold">
                      {member.name}
                    </CardTitle>
                    <CardDescription className="space-y-1">
                      <div className="font-medium text-primary">
                        {member.title}
                      </div>
                      <div className="flex items-center justify-center space-x-1 text-sm">
                        <Building className="h-3 w-3" />
                        <span>{member.organization}</span>
                      </div>
                      <div className="flex items-center justify-center space-x-1 text-sm">
                        <MapPin className="h-3 w-3" />
                        <span>{member.location}</span>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-3 flex flex-col justify-between">
                    <p className="text-sm text-muted-foreground">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Committee
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-card-foreground">Technical Committee</h2>
            <p className="text-lg text-muted-foreground">
              Track chairs and technical experts overseeing the conference program
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalCommittee.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-3">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-20 h-20 rounded-full object-cover mx-auto"
                    />
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription className="space-y-1">
                    <div className="font-medium text-primary">{member.title}</div>
                    <div className="flex items-center justify-center space-x-1 text-sm">
                      <Building className="h-3 w-3" />
                      <span>{member.organization}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1 text-sm">
                      <MapPin className="h-3 w-3" />
                      <span>{member.location}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {member.expertise.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* Review Board */}
      {/* <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              International Review Board
            </h2>
            <p className="text-lg text-muted-foreground">
              Distinguished researchers from around the world ensuring the
              quality of submissions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {reviewBoard.map((reviewer, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-sm transition-shadow"
              >
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <h3 className="font-medium text-sm">{reviewer.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {reviewer.organization}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      {reviewer.country}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* Organising Committee and Volunteer */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              volunteer and Organising committee
            </h2>
            <p className="text-lg text-muted-foreground">
              Coming Soon
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {volunteer.map((reviewer, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-sm transition-shadow"
              >
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <h3 className="font-medium text-sm">{reviewer.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {reviewer.organization}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      {reviewer.country}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold">
              Questions About the Conference?
            </h2>
            <p className="text-lg opacity-90">
              Contact our organizing committee for any inquiries about RAIST 2026
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
