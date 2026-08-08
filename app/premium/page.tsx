import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Check, 
  X,
  Crown,
  Video,
  Users,
  FileText,
  Bell,
  Headphones,
  Zap,
  Star
} from "lucide-react"

export const metadata: Metadata = {
  title: "Premium Membership - CivilWire News",
  description: "Get unlimited access to exclusive content, ad-free viewing, priority attorney matching, and more with CivilWire News Premium.",
}

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Basic access to educational content",
    features: [
      { text: "Access to free videos", included: true },
      { text: "Browse attorney directory", included: true },
      { text: "State law information", included: true },
      { text: "Email newsletter", included: true },
      { text: "Exclusive premium videos", included: false },
      { text: "Ad-free experience", included: false },
      { text: "Priority attorney matching", included: false },
      { text: "Downloadable checklists", included: false },
      { text: "Live Q&A sessions", included: false },
    ],
    cta: "Current Plan",
    highlighted: false,
  },
  {
    name: "Premium",
    price: "$19",
    period: "/month",
    description: "Full access for individuals",
    features: [
      { text: "Access to all videos", included: true },
      { text: "Browse attorney directory", included: true },
      { text: "State law information", included: true },
      { text: "Email newsletter", included: true },
      { text: "Exclusive premium videos", included: true },
      { text: "Ad-free experience", included: true },
      { text: "Priority attorney matching", included: true },
      { text: "Downloadable checklists", included: true },
      { text: "Live Q&A sessions", included: false },
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Premium+",
    price: "$39",
    period: "/month",
    description: "Everything plus live support",
    features: [
      { text: "Access to all videos", included: true },
      { text: "Browse attorney directory", included: true },
      { text: "State law information", included: true },
      { text: "Email newsletter", included: true },
      { text: "Exclusive premium videos", included: true },
      { text: "Ad-free experience", included: true },
      { text: "Priority attorney matching", included: true },
      { text: "Downloadable checklists", included: true },
      { text: "Monthly live Q&A sessions", included: true },
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
]

const premiumFeatures = [
  {
    icon: Video,
    title: "Exclusive Video Content",
    description: "Access in-depth guides, expert interviews, and advanced strategies not available to free members.",
  },
  {
    icon: Users,
    title: "Priority Attorney Matching",
    description: "Get matched with qualified attorneys faster with priority placement in our attorney matching system.",
  },
  {
    icon: FileText,
    title: "Downloadable Resources",
    description: "Access printable checklists, worksheets, and guides to help organize your case.",
  },
  {
    icon: Bell,
    title: "Early Access",
    description: "Be the first to know about new content, law changes, and important updates in your state.",
  },
  {
    icon: Headphones,
    title: "Live Q&A Sessions",
    description: "Premium+ members can join monthly live sessions with family law experts (not legal advice).",
  },
  {
    icon: Zap,
    title: "Ad-Free Experience",
    description: "Enjoy all content without interruptions or advertisements.",
  },
]

const testimonials = [
  {
    quote: "The premium content helped me understand the process so much better. I felt prepared for every meeting with my attorney.",
    author: "Michael T.",
    location: "Texas",
    rating: 5,
  },
  {
    quote: "Worth every penny. The downloadable checklists alone saved me hours of work organizing my documents.",
    author: "Sarah M.",
    location: "California",
    rating: 5,
  },
  {
    quote: "The priority attorney matching connected me with an excellent lawyer who specializes in exactly my situation.",
    author: "Jennifer R.",
    location: "Florida",
    rating: 5,
  },
]

export default function PremiumPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-[#0A1628] py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <Badge className="bg-[#0066FF]/20 text-[#0066FF] hover:bg-[#0066FF]/30 mb-4">
              <Crown className="h-3.5 w-3.5 mr-1" />
              Premium Membership
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get the Full Picture
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Unlock exclusive content, ad-free viewing, priority attorney matching, 
              and resources to help you navigate your situation with confidence.
            </p>
            <Button asChild size="lg" className="bg-[#0066FF] hover:bg-[#3385FF] text-white">
              <Link href="#pricing">
                View Plans
              </Link>
            </Button>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628] mb-4">
                Premium Benefits
              </h2>
              <p className="text-[#64748B] max-w-2xl mx-auto">
                Everything you need to stay informed and prepared throughout your journey.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {premiumFeatures.map((feature) => (
                <Card key={feature.title}>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 bg-[#0066FF]/10 rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-[#0066FF]" />
                    </div>
                    <h3 className="font-semibold text-[#0A1628] mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#64748B]">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-16 bg-[#F8FAFC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628] mb-4">
                Choose Your Plan
              </h2>
              <p className="text-[#64748B]">
                Start with a 7-day free trial. Cancel anytime.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {plans.map((plan) => (
                <Card 
                  key={plan.name} 
                  className={`relative ${plan.highlighted ? "border-2 border-[#0066FF] shadow-lg" : ""}`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-[#0066FF] text-white">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-[#0A1628]">{plan.price}</span>
                      <span className="text-[#64748B]">{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          {feature.included ? (
                            <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                          ) : (
                            <X className="h-5 w-5 text-gray-300 flex-shrink-0" />
                          )}
                          <span className={`text-sm ${feature.included ? "text-[#0A1628]" : "text-gray-400"}`}>
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      asChild 
                      className={`w-full ${plan.highlighted 
                        ? "bg-[#0066FF] hover:bg-[#3385FF] text-white" 
                        : plan.name === "Free" 
                          ? "bg-gray-100 text-gray-500 cursor-default hover:bg-gray-100"
                          : ""
                      }`}
                      variant={plan.highlighted ? "default" : "outline"}
                      disabled={plan.name === "Free"}
                    >
                      {plan.name === "Free" ? (
                        <span>{plan.cta}</span>
                      ) : (
                        <Link href="/premium/checkout">{plan.cta}</Link>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628] mb-4">
                What Members Say
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-[#64748B] mb-4 italic">
                      &quot;{testimonial.quote}&quot;
                    </p>
                    <p className="text-sm font-semibold text-[#0A1628]">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {testimonial.location}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-[#F8FAFC]">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628] mb-4">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-[#0A1628] mb-2">
                  Can I cancel anytime?
                </h3>
                <p className="text-sm text-[#64748B]">
                  Yes, you can cancel your subscription at any time. You&apos;ll continue to have 
                  access until the end of your billing period.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A1628] mb-2">
                  Is there a free trial?
                </h3>
                <p className="text-sm text-[#64748B]">
                  Yes, all paid plans include a 7-day free trial. You won&apos;t be charged 
                  until the trial ends.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A1628] mb-2">
                  What payment methods do you accept?
                </h3>
                <p className="text-sm text-[#64748B]">
                  We accept all major credit cards, debit cards, and PayPal through our 
                  secure payment processor, Stripe.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A1628] mb-2">
                  Does premium include legal advice?
                </h3>
                <p className="text-sm text-[#64748B]">
                  No. CivilWire News provides educational content only. Premium membership 
                  does not include legal advice. Always consult a licensed attorney for 
                  legal guidance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#0A1628]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <Crown className="h-12 w-12 text-[#0066FF] mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Join thousands of members who are better prepared for their family law matters.
            </p>
            <Button asChild size="lg" className="bg-[#0066FF] hover:bg-[#3385FF] text-white">
              <Link href="#pricing">
                Start Your Free Trial
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
