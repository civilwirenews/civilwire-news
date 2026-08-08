import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoCard } from "@/components/video-card"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Scale, FileText, CheckSquare, Users, ArrowRight, Home, Heart, FileCheck, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// All 50 states data mapping with correct individual state flags
const stateData: Record<string, { name: string; abbreviation: string; flag: string }> = {
  "alabama": { name: "Alabama", abbreviation: "AL", flag: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Alabama.svg" },
  "alaska": { name: "Alaska", abbreviation: "AK", flag: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Flag_of_Alaska.svg" },
  "arizona": { name: "Arizona", abbreviation: "AZ", flag: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Flag_of_Arizona.svg" },
  "arkansas": { name: "Arkansas", abbreviation: "AR", flag: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Flag_of_Arkansas.svg" },
  "california": { name: "California", abbreviation: "CA", flag: "https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_California.svg" },
  "colorado": { name: "Colorado", abbreviation: "CO", flag: "https://upload.wikimedia.org/wikipedia/commons/4/46/Flag_of_Colorado.svg" },
  "connecticut": { name: "Connecticut", abbreviation: "CT", flag: "https://upload.wikimedia.org/wikipedia/commons/9/96/Flag_of_Connecticut.svg" },
  "delaware": { name: "Delaware", abbreviation: "DE", flag: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Flag_of_Delaware.svg" },
  "florida": { name: "Florida", abbreviation: "FL", flag: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Flag_of_Florida.svg" },
  "georgia": { name: "Georgia", abbreviation: "GA", flag: "https://upload.wikimedia.org/wikipedia/commons/5/54/Flag_of_Georgia_%28U.S._state%29.svg" },
  "hawaii": { name: "Hawaii", abbreviation: "HI", flag: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Flag_of_Hawaii.svg" },
  "idaho": { name: "Idaho", abbreviation: "ID", flag: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_Idaho.svg" },
  "illinois": { name: "Illinois", abbreviation: "IL", flag: "https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_Illinois.svg" },
  "indiana": { name: "Indiana", abbreviation: "IN", flag: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Flag_of_Indiana.svg" },
  "iowa": { name: "Iowa", abbreviation: "IA", flag: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Flag_of_Iowa.svg" },
  "kansas": { name: "Kansas", abbreviation: "KS", flag: "https://upload.wikimedia.org/wikipedia/commons/d/da/Flag_of_Kansas.svg" },
  "kentucky": { name: "Kentucky", abbreviation: "KY", flag: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Flag_of_Kentucky.svg" },
  "louisiana": { name: "Louisiana", abbreviation: "LA", flag: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Flag_of_Louisiana.svg" },
  "maine": { name: "Maine", abbreviation: "ME", flag: "https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_Maine.svg" },
  "maryland": { name: "Maryland", abbreviation: "MD", flag: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Flag_of_Maryland.svg" },
  "massachusetts": { name: "Massachusetts", abbreviation: "MA", flag: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Flag_of_Massachusetts.svg" },
  "michigan": { name: "Michigan", abbreviation: "MI", flag: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Flag_of_Michigan.svg" },
  "minnesota": { name: "Minnesota", abbreviation: "MN", flag: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Minnesota.svg" },
  "mississippi": { name: "Mississippi", abbreviation: "MS", flag: "https://upload.wikimedia.org/wikipedia/commons/4/42/Flag_of_Mississippi.svg" },
  "missouri": { name: "Missouri", abbreviation: "MO", flag: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Flag_of_Missouri.svg" },
  "montana": { name: "Montana", abbreviation: "MT", flag: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_Montana.svg" },
  "nebraska": { name: "Nebraska", abbreviation: "NE", flag: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Flag_of_Nebraska.svg" },
  "nevada": { name: "Nevada", abbreviation: "NV", flag: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Flag_of_Nevada.svg" },
  "new-hampshire": { name: "New Hampshire", abbreviation: "NH", flag: "https://upload.wikimedia.org/wikipedia/commons/2/28/Flag_of_New_Hampshire.svg" },
  "new-jersey": { name: "New Jersey", abbreviation: "NJ", flag: "https://upload.wikimedia.org/wikipedia/commons/9/92/Flag_of_New_Jersey.svg" },
  "new-mexico": { name: "New Mexico", abbreviation: "NM", flag: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_New_Mexico.svg" },
  "new-york": { name: "New York", abbreviation: "NY", flag: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_New_York.svg" },
  "north-carolina": { name: "North Carolina", abbreviation: "NC", flag: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Flag_of_North_Carolina.svg" },
  "north-dakota": { name: "North Dakota", abbreviation: "ND", flag: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Flag_of_North_Dakota.svg" },
  "ohio": { name: "Ohio", abbreviation: "OH", flag: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Ohio.svg" },
  "oklahoma": { name: "Oklahoma", abbreviation: "OK", flag: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Flag_of_Oklahoma.svg" },
  "oregon": { name: "Oregon", abbreviation: "OR", flag: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Oregon.svg" },
  "pennsylvania": { name: "Pennsylvania", abbreviation: "PA", flag: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Flag_of_Pennsylvania.svg" },
  "rhode-island": { name: "Rhode Island", abbreviation: "RI", flag: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Rhode_Island.svg" },
  "south-carolina": { name: "South Carolina", abbreviation: "SC", flag: "https://upload.wikimedia.org/wikipedia/commons/6/69/Flag_of_South_Carolina.svg" },
  "south-dakota": { name: "South Dakota", abbreviation: "SD", flag: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_South_Dakota.svg" },
  "tennessee": { name: "Tennessee", abbreviation: "TN", flag: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Flag_of_Tennessee.svg" },
  "texas": { name: "Texas", abbreviation: "TX", flag: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Flag_of_Texas.svg" },
  "utah": { name: "Utah", abbreviation: "UT", flag: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Flag_of_Utah.svg" },
  "vermont": { name: "Vermont", abbreviation: "VT", flag: "https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Vermont.svg" },
  "virginia": { name: "Virginia", abbreviation: "VA", flag: "https://upload.wikimedia.org/wikipedia/commons/4/47/Flag_of_Virginia.svg" },
  "washington": { name: "Washington", abbreviation: "WA", flag: "https://upload.wikimedia.org/wikipedia/commons/5/54/Flag_of_Washington.svg" },
  "west-virginia": { name: "West Virginia", abbreviation: "WV", flag: "https://upload.wikimedia.org/wikipedia/commons/2/22/Flag_of_West_Virginia.svg" },
  "wisconsin": { name: "Wisconsin", abbreviation: "WI", flag: "https://upload.wikimedia.org/wikipedia/commons/2/22/Flag_of_Wisconsin.svg" },
  "wyoming": { name: "Wyoming", abbreviation: "WY", flag: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Wyoming.svg" },
}

interface PageProps {
  params: Promise<{ state: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const stateInfo = stateData[resolvedParams.state]
  if (!stateInfo) return { title: "State Not Found" }
  
  return {
    title: `${stateInfo.name} Cohabitation & Relationship Law Resources`,
    description: `Cohabitation agreements, palimony laws, common law marriage, and property rights for unmarried couples in ${stateInfo.name}.`,
  }
}

export function generateStaticParams() {
  return Object.keys(stateData).map((state) => ({
    state: state,
  }))
}

const hisSideStateVideos = [
  {
    id: "his-state-1",
    title: "What Men Should Research Before Moving In",
    thumbnail: "https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?w=400&h=225&fit=crop",
    duration: "18:20",
    views: "52K",
    category: "his-side" as const,
  },
  {
    id: "his-state-2",
    title: "Protecting Your Assets as an Unmarried Partner",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop",
    duration: "15:45",
    views: "38K",
    category: "his-side" as const,
  },
]

const herSideStateVideos = [
  {
    id: "her-state-1",
    title: "What Women Should Research Before Moving In",
    thumbnail: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=225&fit=crop",
    duration: "16:45",
    views: "48K",
    category: "her-side" as const,
  },
  {
    id: "her-state-2",
    title: "Understanding Your Rights Without Marriage",
    thumbnail: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=225&fit=crop",
    duration: "14:30",
    views: "42K",
    category: "her-side" as const,
  },
]

export default async function StatePage({ params }: PageProps) {
  const resolvedParams = await params
  const stateInfo = stateData[resolvedParams.state]
  
  if (!stateInfo) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* State Header */}
        <section className="bg-[#0A1628] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[#0066FF] text-lg font-semibold">
                    {stateInfo.abbreviation}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {stateInfo.name} Cohabitation Law
                </h1>
                <p className="text-lg text-gray-300 max-w-2xl">
                  Research cohabitation agreements, palimony, common law marriage, 
                  and property rights for unmarried couples in {stateInfo.name}. 
                  This information is for educational purposes only.
                </p>
              </div>
              <div className="hidden md:block">
                <Image
                  src={stateInfo.flag}
                  alt={`${stateInfo.name} State Flag`}
                  width={120}
                  height={80}
                  className="rounded shadow-lg"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Card>
              <CardContent className="pt-6">
                <p className="text-[#0A1628] leading-relaxed">
                  Understanding cohabitation and relationship laws in {stateInfo.name} is essential 
                  for unmarried couples considering moving in together. Each state has different 
                  rules regarding cohabitation agreements, palimony claims, common law marriage 
                  recognition, and property rights. This page provides general educational information 
                  about {stateInfo.name}&apos;s approach to these topics. Always consult with a licensed 
                  attorney in {stateInfo.name} for specific legal advice regarding your situation.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Legal Topics Grid */}
        <section className="py-12 bg-[#F8FAFC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Cohabitation Laws */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#0066FF]/10 rounded-lg flex items-center justify-center">
                      <Home className="h-5 w-5 text-[#0066FF]" />
                    </div>
                    <CardTitle>Cohabitation Laws</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#64748B] mb-4">
                    Cohabitation agreements in {stateInfo.name} are contracts between unmarried 
                    couples that outline how property, finances, and other matters will be 
                    handled during the relationship and if it ends. Research whether 
                    {stateInfo.name} courts enforce these agreements and what requirements 
                    must be met for them to be valid.
                  </p>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                      <span>Research if cohabitation agreements are enforceable</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                      <span>Understand what provisions can be included</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                      <span>Learn about signing requirements</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Palimony Laws */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#CC0000]/10 rounded-lg flex items-center justify-center">
                      <Heart className="h-5 w-5 text-[#CC0000]" />
                    </div>
                    <CardTitle>Palimony Laws</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#64748B] mb-4">
                    Palimony refers to support payments made to an unmarried partner after a 
                    long-term relationship ends. {stateInfo.name}&apos;s approach to palimony claims 
                    may differ significantly from other states. Research whether {stateInfo.name} 
                    recognizes palimony claims and under what circumstances they may be awarded.
                  </p>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#CC0000] mt-0.5 flex-shrink-0" />
                      <span>Research if {stateInfo.name} recognizes palimony</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#CC0000] mt-0.5 flex-shrink-0" />
                      <span>Understand what evidence may be required</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#CC0000] mt-0.5 flex-shrink-0" />
                      <span>Learn about relevant case precedents</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Common Law Marriage */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#0066FF]/10 rounded-lg flex items-center justify-center">
                      <Scale className="h-5 w-5 text-[#0066FF]" />
                    </div>
                    <CardTitle>Common Law Marriage</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#64748B] mb-4">
                    Common law marriage is a legal marriage that occurs without a ceremony or 
                    marriage license. Only a few states currently recognize new common law 
                    marriages. Research whether {stateInfo.name} recognizes common law marriage 
                    and what criteria must be met if it does.
                  </p>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                      <span>Check if {stateInfo.name} recognizes common law marriage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                      <span>Understand the requirements if recognized</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                      <span>Learn how out-of-state common law marriages are treated</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Prenuptial Agreements */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#0066FF]/10 rounded-lg flex items-center justify-center">
                      <FileCheck className="h-5 w-5 text-[#0066FF]" />
                    </div>
                    <CardTitle>Prenuptial Agreements</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#64748B] mb-4">
                    If you are considering marriage after cohabitation, understanding 
                    {stateInfo.name}&apos;s prenuptial agreement laws is important. Prenups can 
                    protect assets acquired before and during marriage. Research the requirements 
                    for a valid prenuptial agreement in {stateInfo.name}.
                  </p>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                      <span>Research prenup requirements in {stateInfo.name}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                      <span>Understand what can and cannot be included</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                      <span>Learn about disclosure requirements</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Property Rights */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#0066FF]/10 rounded-lg flex items-center justify-center">
                      <Building className="h-5 w-5 text-[#0066FF]" />
                    </div>
                    <CardTitle>Property Rights for Unmarried Couples</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#64748B] mb-4">
                    Unlike married couples, unmarried partners in {stateInfo.name} generally do not 
                    have automatic property rights to each other&apos;s assets. Understanding how 
                    property is divided when an unmarried couple separates is crucial. Research 
                    how {stateInfo.name} handles property disputes between unmarried partners.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <ul className="text-sm space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                        <span>Research joint property ownership options</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                        <span>Understand how real estate titles work</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                        <span>Learn about lease implications</span>
                      </li>
                    </ul>
                    <ul className="text-sm space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                        <span>Research bank account ownership</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                        <span>Understand vehicle title considerations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckSquare className="h-4 w-4 text-[#0066FF] mt-0.5 flex-shrink-0" />
                        <span>Learn about debt responsibility</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* His Side Videos */}
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-[#0066FF] rounded-full" />
                <h2 className="text-2xl font-bold text-[#0A1628]">
                  His Side - {stateInfo.name}
                </h2>
              </div>
              <Link
                href="/his-side"
                className="flex items-center gap-1 text-[#0066FF] hover:text-[#3385FF] font-medium text-sm"
              >
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {hisSideStateVideos.map((video) => (
                <VideoCard key={video.id} {...video} state={stateInfo.name} />
              ))}
            </div>
            <p className="text-sm text-[#64748B] mt-4 text-center">
              More {stateInfo.name}-specific videos for men coming soon
            </p>
          </div>
        </section>

        {/* Her Side Videos */}
        <section className="py-12 bg-[#F8FAFC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-[#CC0000] rounded-full" />
                <h2 className="text-2xl font-bold text-[#0A1628]">
                  Her Side - {stateInfo.name}
                </h2>
              </div>
              <Link
                href="/her-side"
                className="flex items-center gap-1 text-[#0066FF] hover:text-[#3385FF] font-medium text-sm"
              >
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {herSideStateVideos.map((video) => (
                <VideoCard key={video.id} {...video} state={stateInfo.name} />
              ))}
            </div>
            <p className="text-sm text-[#64748B] mt-4 text-center">
              More {stateInfo.name}-specific videos for women coming soon
            </p>
          </div>
        </section>

        {/* Attorney Directory CTA */}
        <section className="py-12 bg-[#0A1628]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#0066FF]/20 rounded-full flex items-center justify-center">
                  <Users className="h-7 w-7 text-[#0066FF]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Find an Attorney in {stateInfo.name}
                  </h3>
                  <p className="text-gray-400">
                    Connect with family law attorneys licensed in {stateInfo.name}
                  </p>
                </div>
              </div>
              <Button asChild className="bg-[#0066FF] hover:bg-[#3385FF] text-white">
                <Link href={`/attorneys?state=${resolvedParams.state}`}>
                  Browse {stateInfo.name} Attorneys
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-8 bg-[#CC0000]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-start gap-4">
              <FileText className="h-6 w-6 text-[#CC0000] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-[#CC0000] mb-2">Important Disclaimer</h4>
                <p className="text-sm text-[#0A1628]">
                  The information on this page about {stateInfo.name} cohabitation and relationship 
                  law is for general educational purposes only. Laws change frequently, and this 
                  information may not reflect the most current legal developments. Nothing on this 
                  page constitutes legal advice. For advice specific to your situation, always 
                  consult with a licensed attorney in {stateInfo.name}.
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
