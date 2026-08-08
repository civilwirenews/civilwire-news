import Image from "next/image"
import Link from "next/link"
import { Play, Clock, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export interface VideoCardProps {
  id: string
  title: string
  description?: string
  thumbnail: string
  duration: string
  views?: string
  category: "his-side" | "her-side" | "general"
  state?: string
  featured?: boolean
}

export function VideoCard({
  id,
  title,
  description,
  thumbnail,
  duration,
  views,
  category,
  state,
  featured = false,
}: VideoCardProps) {
  const categoryColors = {
    "his-side": "bg-[#0066FF] hover:bg-[#3385FF]",
    "her-side": "bg-[#CC0000] hover:bg-[#E60000]",
    general: "bg-[#162337] hover:bg-[#0F1D2F]",
  }

  const categoryLabels = {
    "his-side": "His Side",
    "her-side": "Her Side",
    general: "General",
  }

  return (
    <Link href={`/video/${id}`} className="group block">
      <article className={`rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow ${featured ? "md:flex" : ""}`}>
        {/* Thumbnail */}
        <div className={`relative ${featured ? "md:w-1/2 md:flex-shrink-0" : ""}`}>
          <div className={`relative ${featured ? "aspect-video md:aspect-auto md:h-full" : "aspect-video"}`}>
            <Image
              src={thumbnail}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Play overlay */}
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
                <Play className="h-6 w-6 text-[#0A1628] ml-1" fill="currentColor" />
              </div>
            </div>
            {/* Duration */}
            <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-xs text-white flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {duration}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={`p-4 ${featured ? "md:flex md:flex-col md:justify-center" : ""}`}>
          <div className="flex items-center gap-2 mb-2">
            <Badge className={`${categoryColors[category]} text-white text-xs`}>
              {categoryLabels[category]}
            </Badge>
            {state && (
              <Badge variant="outline" className="text-xs border-[#E2E8F0] text-[#64748B]">
                {state}
              </Badge>
            )}
          </div>
          <h3 className={`font-semibold text-[#0A1628] group-hover:text-[#0066FF] transition-colors line-clamp-2 ${featured ? "text-xl md:text-2xl" : "text-base"}`}>
            {title}
          </h3>
          {description && (
            <p className={`mt-2 text-[#64748B] line-clamp-2 ${featured ? "text-base" : "text-sm"}`}>
              {description}
            </p>
          )}
          {views && (
            <div className="mt-3 flex items-center text-xs text-[#64748B]">
              <Eye className="h-3.5 w-3.5 mr-1" />
              {views} views
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}
