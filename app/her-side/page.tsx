import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoCard } from "@/components/video-card"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Her Side - Women's Perspectives on Cohabitation Law",
  description: "Resources and information for women researching cohabitation agreements, palimony, common law marriage, and property rights for unmarried couples.",
}

const herSideVideos = [
  {
    id: "her-1",
    title: "What Women Need to Research Before Moving In Together",
    description: "Key legal considerations every woman should understand before cohabitation",
    thumbnail: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=225&fit=crop",
    duration: "17:30",
    views: "94K",
    category: "her-side" as const,
  },
  {
    id: "her-2",
    title: "Protecting Your Assets Without a Marriage Certificate",
    description: "How to safeguard your financial interests as an unmarried partner",
    thumbnail: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=225&fit=crop",
    duration: "21:15",
    views: "83K",
    category: "her-side" as const,
  },
  {
    id: "her-3",
    title: "Palimony Rights: What You Can Legally Claim",
    description: "Research what palimony means and if it applies in your state",
    thumbnail: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&h=225&fit=crop",
    duration: "18:50",
    views: "76K",
    category: "her-side" as const,
  },
  {
    id: "her-4",
    title: "Cohabitation Agreements: A Woman's Guide",
    description: "What to include in a cohabitation agreement to protect yourself",
    thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=225&fit=crop",
    duration: "19:20",
    views: "112K",
    category: "her-side" as const,
  },
  {
    id: "her-5",
    title: "Common Law Marriage: Know Your State's Laws",
    description: "Research whether your living situation creates legal obligations",
    thumbnail: "https://images.unsplash.com/photo-1571844307880-751c6d86f3f3?w=400&h=225&fit=crop",
    duration: "23:45",
    views: "145K",
    category: "her-side" as const,
  },
  {
    id: "her-6",
    title: "Financial Planning for Unmarried Couples",
    description: "Considerations for joint expenses and shared finances",
    thumbnail: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=400&h=225&fit=crop",
    duration: "16:15",
    views: "68K",
    category: "her-side" as const,
  },
  {
    id: "her-7",
    title: "Property Rights When Living Together",
    description: "Understanding your rights to shared property without marriage",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=225&fit=crop",
    duration: "14:30",
    views: "52K",
    category: "her-side" as const,
  },
  {
    id: "her-8",
    title: "Adding Your Partner to Your Lease or Mortgage",
    description: "Legal implications of sharing your home ownership or rental",
    thumbnail: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400&h=225&fit=crop",
    duration: "20:40",
    views: "89K",
    category: "her-side" as const,
  },
  {
    id: "her-9",
    title: "When Cohabitation Ends: Your Legal Options",
    description: "Research what happens legally if your relationship ends",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=225&fit=crop",
    duration: "15:55",
    views: "71K",
    category: "her-side" as const,
  },
]

export default function HerSidePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-[#0A1628] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1.5 h-12 bg-[#CC0000] rounded-full" />
              <Badge className="bg-[#CC0000] hover:bg-[#E60000] text-white text-sm px-4 py-1">
                Her Side
              </Badge>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Resources for Women
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl">
              Information and perspectives for women researching cohabitation agreements, 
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
                {herSideVideos.length} videos
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {herSideVideos.map((video) => (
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
