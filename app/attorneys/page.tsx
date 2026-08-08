import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Search, 
  MapPin, 
  Star, 
  Phone, 
  Mail, 
  ExternalLink,
  Filter,
  ChevronDown
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const metadata: Metadata = {
  title: "Attorney Directory - Find Family Law Attorneys",
  description: "Find qualified family law attorneys in your state. Browse our directory of divorce, custody, and family law specialists.",
}

const attorneys = [
  {
    id: "att-1",
    name: "Sarah Mitchell, Esq.",
    firm: "Mitchell Family Law Group",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop",
    state: "California",
    city: "Los Angeles",
    specialties: ["Divorce", "Custody", "High-Asset"],
    rating: 4.9,
    reviews: 127,
    yearsExperience: 15,
    featured: true,
  },
  {
    id: "att-2",
    name: "Michael Chen, Esq.",
    firm: "Chen & Associates",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    state: "Texas",
    city: "Houston",
    specialties: ["Fathers Rights", "Custody", "Mediation"],
    rating: 4.8,
    reviews: 94,
    yearsExperience: 12,
    featured: true,
  },
  {
    id: "att-3",
    name: "Jessica Rodriguez, Esq.",
    firm: "Rodriguez Family Law",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop",
    state: "Florida",
    city: "Miami",
    specialties: ["Divorce", "Alimony", "Property Division"],
    rating: 4.7,
    reviews: 86,
    yearsExperience: 10,
    featured: false,
  },
  {
    id: "att-4",
    name: "David Thompson, Esq.",
    firm: "Thompson Legal Services",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    state: "New York",
    city: "New York City",
    specialties: ["High-Asset Divorce", "Business Valuations"],
    rating: 4.9,
    reviews: 152,
    yearsExperience: 20,
    featured: true,
  },
  {
    id: "att-5",
    name: "Amanda Foster, Esq.",
    firm: "Foster Family Advocates",
    photo: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=200&h=200&fit=crop",
    state: "Illinois",
    city: "Chicago",
    specialties: ["Custody", "Domestic Violence", "Protection Orders"],
    rating: 4.8,
    reviews: 73,
    yearsExperience: 8,
    featured: false,
  },
  {
    id: "att-6",
    name: "Robert Williams, Esq.",
    firm: "Williams Law Firm",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
    state: "California",
    city: "San Francisco",
    specialties: ["Divorce", "Prenuptial Agreements"],
    rating: 4.6,
    reviews: 61,
    yearsExperience: 14,
    featured: false,
  },
]

const states = ["All States", "California", "Texas", "Florida", "New York", "Illinois", "Pennsylvania"]
const specialties = ["All Specialties", "Divorce", "Custody", "Alimony", "Fathers Rights", "High-Asset", "Mediation"]

export default function AttorneysPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-[#0A1628] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Attorney Directory
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mb-8">
              Find qualified family law attorneys in your state. All attorneys are 
              licensed and experienced in family law matters.
            </p>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search by name, city, or specialty..."
                  className="pl-10 h-12 bg-white border-0 text-[#0A1628]"
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-12 bg-white border-0 text-[#0A1628] hover:bg-gray-100">
                    <MapPin className="h-4 w-4 mr-2" />
                    All States
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {states.map((state) => (
                    <DropdownMenuItem key={state}>{state}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </section>

        {/* Filters & Results */}
        <section className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Filter bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-[#64748B]" />
                <span className="text-sm text-[#64748B]">Filter by:</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="text-[#0A1628]">
                      Specialty
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {specialties.map((specialty) => (
                      <DropdownMenuItem key={specialty}>{specialty}</DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <p className="text-sm text-[#64748B]">
                Showing {attorneys.length} attorneys
              </p>
            </div>

            {/* Attorney Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {attorneys.map((attorney) => (
                <Card key={attorney.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    {attorney.featured && (
                      <div className="bg-[#0066FF] px-4 py-1">
                        <span className="text-xs font-semibold text-white uppercase tracking-wider">
                          Featured
                        </span>
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-start gap-4">
                        <Image
                          src={attorney.photo}
                          alt={attorney.name}
                          width={80}
                          height={80}
                          className="rounded-full object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-[#0A1628] truncate">
                            {attorney.name}
                          </h3>
                          <p className="text-sm text-[#64748B] truncate">
                            {attorney.firm}
                          </p>
                          <div className="flex items-center gap-1 mt-1">
                            <MapPin className="h-3.5 w-3.5 text-[#64748B]" />
                            <span className="text-sm text-[#64748B]">
                              {attorney.city}, {attorney.state}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-[#0A1628]">
                            {attorney.rating}
                          </span>
                        </div>
                        <span className="text-sm text-[#64748B]">
                          ({attorney.reviews} reviews)
                        </span>
                        <span className="text-sm text-[#64748B]">
                          &bull; {attorney.yearsExperience} yrs exp
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {attorney.specialties.map((specialty) => (
                          <Badge
                            key={specialty}
                            variant="outline"
                            className="text-xs border-[#E2E8F0] text-[#64748B]"
                          >
                            {specialty}
                          </Badge>
                        ))}
                      </div>

                      <div className="mt-6 flex gap-2">
                        <Button
                          asChild
                          size="sm"
                          className="flex-1 bg-[#0066FF] hover:bg-[#3385FF] text-white"
                        >
                          <Link href={`/attorneys/${attorney.id}`}>
                            View Profile
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-[#0A1628]"
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-[#0A1628]"
                        >
                          <Mail className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-8 text-center">
              <Button variant="outline" className="text-[#0A1628]">
                Load More Attorneys
              </Button>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-[#0A1628]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Are You a Family Law Attorney?
            </h2>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              Join our directory and connect with potential clients looking for 
              qualified family law representation.
            </p>
            <Button asChild className="bg-[#0066FF] hover:bg-[#3385FF] text-white">
              <Link href="/attorneys/join">
                Apply to Join Directory
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Newsletter */}
        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  )
}
