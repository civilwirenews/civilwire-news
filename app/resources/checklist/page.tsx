import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Download, FileText, CheckSquare, Users, Scale, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Research Checklist - Cohabitation & Relationship Law",
  description: "Downloadable checklist, questions to ask your attorney, and documents to gather when researching cohabitation law.",
}

const checklistSections = [
  {
    title: "Before Moving In Together",
    icon: CheckSquare,
    items: [
      "Research your state's common law marriage laws",
      "Understand your state's palimony precedents",
      "Learn about cohabitation agreement enforceability in your state",
      "Research property rights for unmarried couples",
      "Understand how joint accounts and property titles work",
      "Review lease and mortgage implications",
    ],
  },
  {
    title: "Questions to Ask an Attorney",
    icon: HelpCircle,
    items: [
      "Does my state recognize common law marriage?",
      "What happens to property if we separate?",
      "Should I have a cohabitation agreement?",
      "What are my palimony rights or obligations?",
      "How should we title jointly purchased property?",
      "What financial protections do I have without marriage?",
      "How does adding my partner to the lease affect me?",
      "What happens to shared debts if we separate?",
    ],
  },
  {
    title: "Documents to Gather",
    icon: FileText,
    items: [
      "List of all individual assets and their values",
      "List of all individual debts and amounts owed",
      "Bank account statements",
      "Property deeds or titles",
      "Vehicle titles",
      "Lease agreements",
      "Insurance policies",
      "Retirement account statements",
      "Investment account statements",
    ],
  },
  {
    title: "State-Specific Research",
    icon: Scale,
    items: [
      "Look up your state's family code or statutes",
      "Research recent court decisions in your state",
      "Find out if your state has specific cohabitation laws",
      "Check if your state has a Uniform Premarital Agreement Act",
      "Research how your state treats out-of-state agreements",
      "Understand your state's contract law basics",
    ],
  },
]

export default function ResearchChecklistPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-[#0A1628] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#0066FF] rounded-full flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Research Checklist
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl">
              Use this checklist to organize your research before moving in with a partner. 
              Remember: this is for educational purposes only - always consult an attorney.
            </p>
          </div>
        </section>

        {/* Download Section */}
        <section className="py-8 bg-white border-b">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#0A1628]">
                  Download the Full Checklist
                </h2>
                <p className="text-sm text-[#64748B]">
                  Get a printable PDF version to take to your attorney consultation
                </p>
              </div>
              <Button className="bg-[#0066FF] hover:bg-[#3385FF] text-white">
                <Download className="mr-2 h-4 w-4" />
                Download PDF Checklist
              </Button>
            </div>
          </div>
        </section>

        {/* Checklist Sections */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-6">
              {checklistSections.map((section, sectionIndex) => (
                <Card key={sectionIndex}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#0066FF]/10 rounded-lg flex items-center justify-center">
                        <section.icon className="h-5 w-5 text-[#0066FF]" />
                      </div>
                      <CardTitle>{section.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <div className="w-5 h-5 border-2 border-[#E2E8F0] rounded flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-[#0A1628]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Find Attorney CTA */}
        <section className="py-12 bg-[#0A1628]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#0066FF]/20 rounded-full flex items-center justify-center">
                  <Users className="h-7 w-7 text-[#0066FF]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Ready to Consult an Attorney?
                  </h3>
                  <p className="text-gray-400">
                    Find a licensed family law attorney in your state
                  </p>
                </div>
              </div>
              <Button asChild className="bg-[#0066FF] hover:bg-[#3385FF] text-white">
                <Link href="/attorneys">
                  Find an Attorney
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Important Note */}
        <section className="py-8 bg-[#CC0000]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-start gap-4">
              <FileText className="h-6 w-6 text-[#CC0000] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-[#CC0000] mb-2">Important Note</h4>
                <p className="text-sm text-[#0A1628]">
                  This checklist is for informational and educational purposes only. It is not 
                  legal advice and should not be relied upon as such. Laws vary significantly 
                  by state and change frequently. Always consult with a licensed attorney in 
                  your state for advice specific to your situation.
                </p>
              </div>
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
