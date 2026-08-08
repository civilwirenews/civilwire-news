import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { HelpCircle, ChevronDown } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "FAQ - Frequently Asked Questions",
  description: "Answers to common questions about cohabitation agreements, palimony, common law marriage, and more.",
}

const faqs = [
  {
    question: "What is a cohabitation agreement?",
    answer: `A cohabitation agreement is a legal contract between two unmarried people who are living together or planning to live together. It outlines how property, finances, debts, and other matters will be handled during the relationship and if it ends.

These agreements can cover topics such as:
- How expenses will be shared
- Who owns what property
- How jointly acquired property will be divided
- Financial responsibilities during the relationship
- What happens to shared assets if the relationship ends

The enforceability of cohabitation agreements varies by state. Some states treat them like any other contract, while others have specific requirements. Always consult an attorney in your state to understand how these agreements are treated in your jurisdiction.`,
  },
  {
    question: "What is palimony?",
    answer: `Palimony is a term used to describe financial support paid by one unmarried partner to another after a long-term relationship ends. Unlike alimony, which is ordered by a court after a divorce, palimony is not automatically available and depends heavily on state law.

Key points about palimony:
- Not all states recognize palimony claims
- It typically requires some form of agreement (express or implied) between partners
- Some states require the agreement to be in writing
- The relationship must usually have been long-term with some evidence of mutual support
- Courts consider factors like the length of the relationship and contributions made

Palimony laws vary significantly by state. Research your state's specific laws and consult with a licensed attorney to understand your rights or potential obligations.`,
  },
  {
    question: "What is common law marriage?",
    answer: `Common law marriage is a legal marriage that is created without a formal ceremony or marriage license. Instead, it is established when a couple meets certain criteria set by their state.

Currently, only a handful of states recognize new common law marriages:
- Colorado
- Iowa
- Kansas
- Montana
- New Hampshire (for inheritance only)
- Oklahoma
- Rhode Island
- Texas
- Utah
- District of Columbia

Requirements typically include:
- Both parties must be legally able to marry
- The couple must live together
- Both must intend to be married
- The couple must present themselves publicly as married

Important: Even if your state doesn't recognize common law marriage, it may recognize a common law marriage that was validly created in another state. Always research your specific state's laws and consult an attorney.`,
  },
  {
    question: "Do I need a prenup?",
    answer: `Whether you need a prenuptial agreement depends on your personal circumstances. A prenup is a contract signed before marriage that outlines how assets, debts, and other financial matters will be handled during the marriage and if it ends.

You might consider a prenup if:
- You or your partner have significant assets
- Either of you owns a business
- You have children from a previous relationship
- There is a significant difference in wealth or income
- You want to protect an inheritance
- Either of you has significant debt

Prenuptial agreements are different from cohabitation agreements, which are for unmarried couples. If you are currently cohabiting and considering marriage, you may want to discuss both types of agreements with an attorney.

Prenup requirements vary by state, so consult with a licensed attorney in your state to understand what can be included and how to ensure the agreement is enforceable.`,
  },
  {
    question: "How do I find an attorney?",
    answer: `Finding the right attorney for cohabitation or family law matters involves several steps:

1. Research attorneys in your state: Look for attorneys who specialize in family law, contract law, or cohabitation agreements.

2. Check credentials: Verify the attorney is licensed in your state and in good standing with the bar association.

3. Read reviews: Look for reviews from other clients to understand their experience.

4. Schedule consultations: Many attorneys offer free or low-cost initial consultations. Use this time to ask questions and assess fit.

5. Ask about experience: Inquire about the attorney's specific experience with cohabitation agreements, palimony, or your specific legal matter.

6. Discuss fees: Understand the attorney's fee structure upfront (hourly rate, flat fee, retainer).

You can use our Attorney Directory to find family law attorneys in your state, but always do your own research and due diligence before hiring any legal professional.`,
  },
  {
    question: "Is this legal advice?",
    answer: `No. CivilWire News provides informational and educational content only. Nothing on this website, in our videos, or in any of our content constitutes legal advice.

Important points to understand:
- Our content is for general educational purposes
- Laws vary significantly from state to state
- Laws change frequently
- Your specific situation may have unique factors
- Only a licensed attorney can provide legal advice
- We do not create an attorney-client relationship

What you should do:
- Use our content as a starting point for your own research
- Verify all information with official sources
- Always consult with a licensed attorney in your state before making legal decisions
- Do not rely solely on our content for important legal matters

For advice specific to your situation, you must consult with a licensed attorney in your state who can review the details of your case and provide personalized guidance.`,
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-[#0A1628] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#0066FF] rounded-full flex items-center justify-center">
                <HelpCircle className="h-6 w-6 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl">
              Common questions about cohabitation agreements, palimony, common law marriage, 
              and finding legal help. Remember: this is educational information, not legal advice.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-white rounded-lg border border-[#E2E8F0] px-6"
                >
                  <AccordionTrigger className="text-left text-[#0A1628] font-semibold hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#64748B] pb-4">
                    <div className="whitespace-pre-line">{faq.answer}</div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Still Have Questions */}
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-[#0A1628] mb-4">
              Still Have Questions?
            </h2>
            <p className="text-[#64748B] mb-6">
              If you have a question that isn&apos;t answered here, you can contact us or 
              consult with a licensed attorney in your state.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#0066FF] text-white font-medium rounded-lg hover:bg-[#3385FF] transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/attorneys"
                className="inline-flex items-center justify-center px-6 py-3 border border-[#0066FF] text-[#0066FF] font-medium rounded-lg hover:bg-[#0066FF]/5 transition-colors"
              >
                Find an Attorney
              </Link>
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
