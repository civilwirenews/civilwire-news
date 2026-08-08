import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoCard } from "@/components/video-card"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "His Side - Men's Perspectives on Cohabitation Law",
  description: "Resources and information for men researching cohabitation agreements, palimony, common law marriage, and property rights for unmarried couples.",
}

const hisSideVideos = [
  {
    id: "his-1",
    title: "What Men Need to Research Before Moving In Together",
    description: "Key legal considerations every man should understand before cohabitation",
    thumbnail: "https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?w=400&h=225&fit=crop",
    duration: "16:20",
    views: "89K",
    category: "his-side" as const,
  },
  {
    id: "his-2",
    title: "Your Financial Rights as an Unmarried Partner",
    description: "Understanding what protections exist for unmarried couples",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop",
    duration: "14:55",
    views: "72K",
    category: "his-side" as const,
  },
  {
    id: "his-3",
    title: "Common Law Marriage: What It Could Cost You",
    description: "Research which states recognize common law marriage and implications",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=225&fit=crop",
    duration: "19:40",
    views: "61K",
    category: "his-side" as const,
  },
  {
    id: "his-4",
    title: "Cohabitation Agreements: A Man's Guide",
    description: "What to include in a cohabitation agreement to protect yourself",
    thumbnail: "https://images.unsplash.com/photo-1521791055366-0d553872125f?w=400&h=225&fit=crop",
    duration: "22:15",
    views: "156K",
    category: "his-side" as const,
  },
  {
    id: "his-5",
    title: "Adding Your Partner to the Lease: Legal Implications",
    description: "Do your research before adding someone to your rental agreement",
    thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=225&fit=crop",
    duration: "18:30",
    views: "98K",
    category: "his-side" as const,
  },
  {
    id: "his-6",
    title: "Property Rights When Living Together Unmarried",
    description: "Understanding how property ownership works without marriage",
    thumbnail: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=225&fit=crop",
    duration: "15:45",
    views: "84K",
    category: "his-side" as const,
  },
  {
    id: "his-7",
    title: "Palimony Laws by State: What Men Should Know",
    description: "Research your state's palimony laws before moving in together",
    thumbnail: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400&h=225&fit=crop",
    duration: "20:10",
    views: "67K",
    category: "his-side" as const,
  },
  {
    id: "his-8",
    title: "Cohabitation vs Marriage Rights: Key Differences",
    description: "What legal protections you have and don't have without marriage",
    thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=225&fit=crop",
    duration: "17:25",
    views: "45K",
    category: "his-side" as const,
  },
  {
    id: "his-9",
    title: "When Moving In Goes Wrong: Protecting Your Exit",
    description: "Research what happens legally if cohabitation ends",
    thumbnail: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=225&fit=crop",
    duration: "21:00",
    views: "53K",
    category: "his-side" as const,
  },
]

export default function HisSidePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-[#0A1628] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1.5 h-12 bg-[#0066FF] rounded-full" />
              <Badge className="bg-[#0066FF] hover:bg-[#3385FF] text-white text-sm px-4 py-1">
                His Side
              </Badge>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Resources for Men
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl">
              Information and perspectives for men researching cohabitation agreements, 
              palimony laws, and property rights for unmarried couples. Do your research and consult an attorney.
            </p>
          </div>
        </section>

        {/* Videos Grid */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-[#0A1628]">
                All Videos
              </h2>
              <span className="text-[#64748B] text-sm">
                {hisSideVideos.length} videos
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {hisSideVideos.map((video) => (
                <VideoCard key={video.id} {...video} />
              ))}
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
