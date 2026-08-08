"use client"

import { AlertTriangle } from "lucide-react"

interface BreakingNewsItem {
  id: string
  text: string
  link?: string
}

const breakingNews: BreakingNewsItem[] = [
  { id: "1", text: "Research: Only 8 states currently recognize common law marriage - do your research" },
  { id: "2", text: "Cohabitation agreements: What you need to know before moving in together" },
  { id: "3", text: "Palimony laws vary widely by state - consult an attorney in your jurisdiction" },
  { id: "4", text: "Property rights for unmarried couples: Research your state's laws" },
  { id: "5", text: "Adding a partner to your lease? Know the legal implications first" },
]

export function BreakingNewsTicker() {
  return (
    <div className="bg-[#CC0000] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-10">
          {/* Breaking Label */}
          <div className="flex items-center gap-2 pr-4 flex-shrink-0 border-r border-[#E60000]">
            <AlertTriangle className="h-4 w-4 text-white animate-pulse" />
            <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
              Breaking
            </span>
          </div>

          {/* Scrolling Ticker */}
          <div className="flex-1 overflow-hidden ml-4">
            <div className="animate-ticker flex whitespace-nowrap">
              {[...breakingNews, ...breakingNews].map((item, index) => (
                <span
                  key={`${item.id}-${index}`}
                  className="inline-flex items-center text-sm text-white mr-12"
                >
                  <span className="w-1.5 h-1.5 bg-white rounded-full mr-3" />
                  {item.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
