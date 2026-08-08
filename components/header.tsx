"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X, Search, User, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut",
  "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa",
  "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan",
  "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
  "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia",
  "Wisconsin", "Wyoming"
]

const navigation = [
  { name: "Home", href: "/" },
  { name: "His Side", href: "/his-side" },
  { name: "Her Side", href: "/her-side" },
  { name: "Attorneys", href: "/attorneys" },
  { name: "Premium", href: "/premium" },
  { name: "About", href: "/about" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="bg-[#0A1628] sticky top-0 z-50">
      {/* Top bar with search and login */}
      <div className="border-b border-[#162337]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-10 items-center justify-end gap-4">
            <div className="relative">
              {searchOpen ? (
                <div className="flex items-center gap-2">
                  <Input
                    type="search"
                    placeholder="Search..."
                    className="h-7 w-48 bg-[#162337] border-[#162337] text-white placeholder:text-gray-400 text-sm"
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="text-gray-400 hover:text-white flex items-center gap-1 text-sm"
                >
                  <Search className="h-4 w-4" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              )}
            </div>
            <Link
              href="/login"
              className="text-gray-400 hover:text-white flex items-center gap-1 text-sm"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image
              src="/images/civilwirenews_logo.png"
              alt="CivilWire News"
              width={56}
              height={56}
              className="h-12 w-12 sm:h-14 sm:w-14"
            />
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-white tracking-tight">CIVIL</span>
              <span className="text-lg font-bold text-[#0066FF] tracking-tight">WIRE</span>
              <span className="block text-[10px] font-semibold text-[#CC0000] tracking-widest -mt-1">NEWS</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-white hover:text-[#0066FF] transition-colors"
              >
                {item.name}
              </Link>
            ))}

            {/* State Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-sm font-medium text-white hover:text-[#0066FF] transition-colors">
                  Browse by State
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="max-h-80 overflow-y-auto bg-[#0F1D2F] border-[#162337]"
                align="end"
              >
                {US_STATES.map((state) => (
                  <DropdownMenuItem key={state} asChild>
                    <Link
                      href={`/state/${state.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-white hover:bg-[#162337] hover:text-[#0066FF] cursor-pointer"
                    >
                      {state}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Toggle menu</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#162337] py-4">
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-3 py-2 text-base font-medium text-white hover:bg-[#162337] hover:text-[#0066FF] rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center justify-between px-3 py-2 text-base font-medium text-white hover:bg-[#162337] hover:text-[#0066FF] rounded-md transition-colors w-full">
                    Browse by State
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="max-h-60 overflow-y-auto bg-[#0F1D2F] border-[#162337] w-56"
                >
                  {US_STATES.map((state) => (
                    <DropdownMenuItem key={state} asChild>
                      <Link
                        href={`/state/${state.toLowerCase().replace(/\s+/g, "-")}`}
                        className="text-white hover:bg-[#162337] hover:text-[#0066FF] cursor-pointer"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {state}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
