import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoCard } from "@/components/video-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Play, 
  Share2, 
  Bookmark, 
  Clock, 
  Eye, 
  Calendar,
  AlertTriangle,
  ExternalLink,
  Facebook,
  Twitter
} from "lucide-react"

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  // In production, fetch video data here
  return {
    title: `Video ${resolvedParams.id} - Family Law Education`,
    description: "Educational video content about family law matters.",
  }
}

// Mock video data
const videoData = {
  id: "featured-1",
  title: "Cohabitation Agreement: What You Need Before They Move In",
  description: `This informational video covers the basics of cohabitation agreements and why they matter for unmarried couples.

Topics covered:
- What is a cohabitation agreement?
- Why unmarried couples should research this option
- Key provisions commonly included
- How these differ from prenuptial agreements
- State-by-state considerations

This video is for educational purposes only. Do your research and always consult a licensed attorney in your state before making any legal decisions.`,
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=675&fit=crop",
  duration: "18:24",
  views: "125,432",
  publishedAt: "January 15, 2026",
  category: "general" as const,
}

const relatedVideos = [
  {
    id: "related-1",
    title: "Common Law Marriage: State-by-State Guide",
    thumbnail: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=225&fit=crop",
    duration: "22:15",
    views: "67K",
    category: "general" as const,
  },
  {
    id: "related-2",
    title: "Palimony Laws Explained: What You Should Research",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=225&fit=crop",
    duration: "16:40",
    views: "54K",
    category: "general" as const,
  },
  {
    id: "related-3",
    title: "Property Rights for Unmarried Couples",
    thumbnail: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400&h=225&fit=crop",
    duration: "14:20",
    views: "42K",
    category: "general" as const,
  },
]

const affiliateLinks = [
  {
    title: "LegalZoom Cohabitation Agreement Templates",
    description: "Research your options for cohabitation agreements",
    link: "#",
    type: "Service",
  },
  {
    title: "Living Together: A Legal Guide for Unmarried Couples",
    description: "Educational resource for understanding your rights",
    link: "#",
    type: "Book",
  },
  {
    title: "Couples Financial Planning Workbook",
    description: "Tools for managing shared finances",
    link: "#",
    type: "Product",
  },
]

export default async function VideoPage({ params }: PageProps) {
  const resolvedParams = await params

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Video Player */}
              <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-6">
                <Image
                  src={videoData.thumbnail}
                  alt={videoData.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 rounded-full bg-[#CC0000] hover:bg-[#E60000] flex items-center justify-center transition-colors">
                    <Play className="h-8 w-8 text-white ml-1" fill="currentColor" />
                  </button>
                </div>
              </div>

              {/* Video Info */}
              <div className="bg-white rounded-lg p-6 mb-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge className="bg-[#162337] hover:bg-[#0F1D2F] text-white">
                    General
                  </Badge>
                  <Badge variant="outline" className="border-[#E2E8F0] text-[#64748B]">
                    Cohabitation
                  </Badge>
                </div>

                <h1 className="text-2xl md:text-3xl font-bold text-[#0A1628] mb-4">
                  {videoData.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-[#64748B] mb-6">
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {videoData.views} views
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {videoData.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {videoData.publishedAt}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mb-6 pb-6 border-b border-[#E2E8F0]">
                  <Button variant="outline" size="sm" className="text-[#0A1628]">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm" className="text-[#0A1628]">
                    <Facebook className="h-4 w-4 mr-2" />
                    Facebook
                  </Button>
                  <Button variant="outline" size="sm" className="text-[#0A1628]">
                    <Twitter className="h-4 w-4 mr-2" />
                    Twitter
                  </Button>
                  <Button variant="outline" size="sm" className="text-[#0A1628]">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </div>

                {/* Description */}
                <div className="prose prose-sm max-w-none">
                  <h3 className="text-lg font-semibold text-[#0A1628] mb-3">
                    About This Video
                  </h3>
                  <div className="text-[#64748B] whitespace-pre-line leading-relaxed">
                    {videoData.description}
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-4 mb-6">
                <div className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-[#CC0000] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-[#991B1B] font-semibold mb-1">
                      Legal Disclaimer
                    </p>
                    <p className="text-xs text-[#991B1B]">
                      CivilWire News is for informational and educational purposes only. 
                      Nothing on this platform constitutes legal advice. Always consult a 
                      licensed attorney in your state for legal guidance.
                    </p>
                  </div>
                </div>
              </div>

              {/* Affiliate Links */}
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-semibold text-[#0A1628] mb-4">
                  Recommended Resources
                </h3>
                <div className="space-y-3">
                  {affiliateLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.link}
                      className="flex items-center justify-between p-3 bg-[#F8FAFC] hover:bg-[#F1F5F9] rounded-lg transition-colors group"
                    >
                      <div>
                        <p className="font-medium text-[#0A1628] group-hover:text-[#0066FF]">
                          {link.title}
                        </p>
                        <p className="text-sm text-[#64748B]">{link.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {link.type}
                        </Badge>
                        <ExternalLink className="h-4 w-4 text-[#64748B] group-hover:text-[#0066FF]" />
                      </div>
                    </a>
                  ))}
                </div>
                <p className="text-xs text-[#64748B] mt-4">
                  * Some links may be affiliate links. We may earn a commission at no cost to you.
                </p>
              </div>
            </div>

            {/* Sidebar - Related Videos */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h3 className="text-lg font-semibold text-[#0A1628] mb-4">
                  Related Videos
                </h3>
                <div className="space-y-4">
                  {relatedVideos.map((video) => (
                    <VideoCard key={video.id} {...video} />
                  ))}
                </div>

                {/* Premium CTA */}
                <div className="mt-6 bg-gradient-to-br from-[#0A1628] to-[#162337] rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-white mb-2">
                    Get Premium Access
                  </h4>
                  <p className="text-sm text-gray-400 mb-4">
                    Unlock exclusive content, ad-free viewing, and priority attorney matching.
                  </p>
                  <Button asChild className="w-full bg-[#0066FF] hover:bg-[#3385FF] text-white">
                    <Link href="/premium">
                      Join Premium
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
