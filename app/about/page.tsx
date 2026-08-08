import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Users, 
  Video, 
  Scale, 
  Shield, 
  Target,
  Heart,
  ArrowRight
} from "lucide-react"

export const metadata: Metadata = {
  title: "About Us - CivilWire News",
  description: "Learn about CivilWire News, our mission to provide balanced family law information, and our commitment to education over advice.",
}

const values = [
  {
    icon: Scale,
    title: "Balanced Perspectives",
    description: "We present information from both sides of family law matters, recognizing that every situation has multiple viewpoints.",
  },
  {
    icon: Shield,
    title: "Educational Focus",
    description: "Our content is designed to inform and educate, never to provide legal advice. We always recommend consulting with licensed attorneys.",
  },
  {
    icon: Target,
    title: "State-Specific Information",
    description: "Family law varies significantly by state. We provide resources tailored to each jurisdiction&apos;s unique laws and procedures.",
  },
  {
    icon: Heart,
    title: "Empathy First",
    description: "We understand that family law matters are deeply personal. Our content is created with compassion and respect.",
  },
]

const stats = [
  { label: "Educational Videos", value: "500+" },
  { label: "States Covered", value: "50" },
  { label: "Monthly Viewers", value: "2M+" },
  { label: "Partner Attorneys", value: "1,200+" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-[#0A1628] py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Education Empowers Better Decisions
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                CivilWire News was founded on a simple belief: people facing family law 
                matters deserve access to clear, balanced information to help them 
                understand their situations and make informed decisions.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-white py-12 border-b border-[#E2E8F0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-[#0066FF]">
                    {stat.value}
                  </p>
                  <p className="text-sm text-[#64748B] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628] mb-6">
                  Our Mission
                </h2>
                <div className="space-y-4 text-[#64748B] leading-relaxed">
                  <p>
                    Family law matters—divorce, custody, support—are among the most 
                    challenging experiences anyone can face. The emotional weight combined 
                    with complex legal procedures can be overwhelming.
                  </p>
                  <p>
                    CivilWire News exists to bridge the information gap. We create 
                    educational content that helps people understand their rights, the 
                    legal processes they may encounter, and the options available to them.
                  </p>
                  <p>
                    We are not a law firm. We do not provide legal advice. Instead, we 
                    provide the educational foundation that helps you have better 
                    conversations with your attorney and make more informed decisions 
                    about your future.
                  </p>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="/images/civilwirenews_banner.jpg"
                  alt="CivilWire News"
                  width={918}
                  height={200}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-[#F8FAFC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628] mb-4">
                Our Values
              </h2>
              <p className="text-[#64748B] max-w-2xl mx-auto">
                These principles guide everything we create and how we serve our community.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="text-center">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 mx-auto bg-[#0066FF]/10 rounded-full flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-[#0066FF]" />
                    </div>
                    <h3 className="font-semibold text-[#0A1628] mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-[#64748B]">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* His Side / Her Side Explanation */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628] mb-4">
                Why &quot;His Side&quot; and &quot;Her Side&quot;?
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-[#F8FAFC] rounded-lg p-6 border-l-4 border-l-[#0066FF]">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-6 w-6 text-[#0066FF]" />
                  <h3 className="text-lg font-semibold text-[#0A1628]">His Side</h3>
                </div>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  Content addressing topics and concerns that tend to affect men more 
                  frequently in family law matters, such as fathers&apos; rights, custody 
                  as a non-primary parent, and alimony obligations.
                </p>
              </div>
              <div className="bg-[#F8FAFC] rounded-lg p-6 border-l-4 border-l-[#CC0000]">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-6 w-6 text-[#CC0000]" />
                  <h3 className="text-lg font-semibold text-[#0A1628]">Her Side</h3>
                </div>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  Content addressing topics and concerns that tend to affect women more 
                  frequently in family law matters, such as financial planning post-divorce, 
                  primary custody considerations, and spousal support.
                </p>
              </div>
            </div>
            <p className="text-center text-sm text-[#64748B] mt-8 max-w-2xl mx-auto">
              Both sections are available to everyone. We believe understanding all 
              perspectives leads to better outcomes for everyone involved, especially 
              children.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#0A1628]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <Video className="h-12 w-12 text-[#0066FF] mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Start Learning Today
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Browse our library of educational videos covering all aspects of family law.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild className="bg-[#0066FF] hover:bg-[#3385FF] text-white">
                <Link href="/#latest-videos">
                  Browse Videos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-gray-600 text-white hover:bg-[#162337]">
                <Link href="/attorneys">
                  Find an Attorney
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  )
}
