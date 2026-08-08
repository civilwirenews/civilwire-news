import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BreakingNewsTicker } from "@/components/breaking-news-ticker"
import { VideoCard } from "@/components/video-card"
import { StateBrowser } from "@/components/state-browser"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Play, ArrowRight, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

// Mock data for videos
const featuredVideo = {
  id: "featured-1",
  title: "Cohabitation Agreement: What You Need Before They Move In",
  description: "Before moving in together, do your research. This video covers what a cohabitation agreement is, why it matters, and what legal protections it may provide for unmarried couples. Always consult an attorney in your state.",
  thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=450&fit=crop",
  duration: "18:24",
  views: "125K",
  category: "general" as const,
}

const latestVideos = [
  {
    id: "video-1",
    title: "Palimony Laws in Florida: What Unmarried Couples Must Research",
    thumbnail: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=225&fit=crop",
    duration: "12:45",
    views: "45K",
    category: "general" as const,
    state: "Florida",
  },
  {
    id: "video-2",
    title: "Common Law Marriage: Are You Accidentally Married in Your State?",
    thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=225&fit=crop",
    duration: "15:30",
    views: "67K",
    category: "general" as const,
    state: "Texas",
  },
  {
    id: "video-3",
    title: "Prenup vs Cohabitation Agreement: Which One Do You Need?",
    thumbnail: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400&h=225&fit=crop",
    duration: "20:15",
    views: "38K",
    category: "general" as const,
  },
  {
    id: "video-4",
    title: "Property Rights Without a Ring: What the Law Says in Your State",
    thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=225&fit=crop",
    duration: "22:10",
    views: "52K",
    category: "general" as const,
    state: "New York",
  },
]

const hisSideVideos = [
  {
    id: "his-1",
    title: "What Men Need to Research Before Moving In Together",
    thumbnail: "https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?w=400&h=225&fit=crop",
    duration: "16:20",
    views: "89K",
    category: "his-side" as const,
  },
  {
    id: "his-2",
    title: "Your Financial Rights as an Unmarried Partner",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop",
    duration: "14:55",
    views: "72K",
    category: "his-side" as const,
  },
  {
    id: "his-3",
    title: "Common Law Marriage: What It Could Cost You",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=225&fit=crop",
    duration: "19:40",
    views: "61K",
    category: "his-side" as const,
  },
]

const herSideVideos = [
  {
    id: "her-1",
    title: "What Women Need to Research Before Moving In Together",
    thumbnail: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=225&fit=crop",
    duration: "17:30",
    views: "94K",
    category: "her-side" as const,
  },
  {
    id: "her-2",
    title: "Protecting Your Assets Without a Marriage Certificate",
    thumbnail: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=225&fit=crop",
    duration: "21:15",
    views: "83K",
    category: "her-side" as const,
  },
  {
    id: "her-3",
    title: "Palimony Rights: What You Can Legally Claim",
    thumbnail: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&h=225&fit=crop",
    duration: "18:50",
    views: "76K",
    category: "her-side" as const,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      <BreakingNewsTicker />

      <main>
        {/* Hero / Featured Video Section */}
        <section className="bg-[#0A1628] py-8 md:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Banner */}
            <div className="mb-8 overflow-hidden rounded-lg">
              <Image
                src="/images/civilwirenews_banner.jpg"
                alt="CivilWire News"
                width={918}
                height={200}
                className="w-full h-auto"
                priority
              />
            </div>

            {/* Featured Video */}
            <div className="grid lg:grid-cols-2 gap-8">
              <Link href={`/video/${featuredVideo.id}`} className="group relative block overflow-hidden rounded-lg">
                <div className="relative aspect-video">
                  <Image
                    src={featuredVideo.thumbnail}
                    alt={featuredVideo.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-[#CC0000] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 text-white ml-1" fill="currentColor" />
                    </div>
                  </div>
                  {/* Duration */}
                  <div className="absolute bottom-4 right-4 bg-black/80 px-3 py-1 rounded text-sm text-white">
                    {featuredVideo.duration}
                  </div>
                  {/* Title overlay */}
                  <div className="absolute bottom-4 left-4 right-20">
                    <span className="inline-block px-2 py-1 bg-[#CC0000] text-white text-xs font-semibold rounded mb-2">
                      FEATURED
                    </span>
                    <h2 className="text-xl md:text-2xl font-bold text-white line-clamp-2">
                      {featuredVideo.title}
                    </h2>
                  </div>
                </div>
              </Link>

              <div className="flex flex-col justify-center">
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {featuredVideo.description}
                </p>
                <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {featuredVideo.views} views
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="bg-[#0066FF] hover:bg-[#3385FF] text-white">
                    <Link href={`/video/${featuredVideo.id}`}>
                      <Play className="mr-2 h-4 w-4" />
                      Watch Now
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="border-gray-600 text-white hover:bg-[#162337] hover:text-white">
                    <Link href="/premium">Join Premium</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Videos */}
        <section id="latest-videos" className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628]">
                Latest Videos
              </h2>
              <Link
                href="/videos"
                className="flex items-center gap-1 text-[#0066FF] hover:text-[#3385FF] font-medium text-sm"
              >
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {latestVideos.map((video) => (
                <VideoCard key={video.id} {...video} />
              ))}
            </div>
          </div>
        </section>

        {/* His Side Section */}
        <section className="bg-[#F8FAFC] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-[#0066FF] rounded-full" />
                <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628]">
                  His Side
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
            <p className="text-[#64748B] mb-6 -mt-4">
              Resources and perspectives for men researching cohabitation and relationship law
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {hisSideVideos.map((video) => (
                <VideoCard key={video.id} {...video} />
              ))}
            </div>
          </div>
        </section>

        {/* Her Side Section */}
        <section className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-[#CC0000] rounded-full" />
                <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628]">
                  Her Side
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
            <p className="text-[#64748B] mb-6 -mt-4">
              Resources and perspectives for women researching cohabitation and relationship law
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {herSideVideos.map((video) => (
                <VideoCard key={video.id} {...video} />
              ))}
            </div>
          </div>
        </section>

        {/* State Browser */}
        <StateBrowser />

        {/* Newsletter */}
        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  )
}
