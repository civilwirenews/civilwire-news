import Link from "next/link"
import Image from "next/image"

const footerLinks = {
  categories: [
    { name: "His Side", href: "/his-side" },
    { name: "Her Side", href: "/her-side" },
    { name: "Latest Videos", href: "/#latest-videos" },
    { name: "Browse by State", href: "/#states" },
  ],
  resources: [
    { name: "Attorney Directory", href: "/attorneys" },
    { name: "Premium Membership", href: "/premium" },
    { name: "Research Checklist", href: "/resources/checklist" },
    { name: "FAQ", href: "/faq" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/civilwirenews_logo.png"
                alt="CivilWire News"
                width={48}
                height={48}
                className="h-12 w-12"
              />
              <div>
                <span className="text-xl font-bold">CIVILWIRE</span>
                <span className="ml-1 text-xl font-bold text-[#CC0000]">NEWS</span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-gray-400 leading-relaxed">
              Your trusted source for family law information and education. 
              Get perspectives from both sides.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0066FF]">
              Categories
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.categories.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0066FF]">
              Resources
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0066FF]">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-[#162337]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="bg-[#162337] rounded-lg p-4">
            <p className="text-xs text-gray-400 leading-relaxed text-center">
              <strong className="text-[#CC0000]">DISCLAIMER:</strong> CivilWire News is for 
              informational and educational purposes only. Nothing on this platform constitutes 
              legal advice. Always consult a licensed attorney in your state for legal guidance.
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#162337]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-xs text-gray-500 text-center">
            &copy; {new Date().getFullYear()} CivilWire News. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
