import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "CivilWire News privacy policy - how we collect, use, and protect your information.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-[#0A1628] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#0066FF] rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl">
              Last updated: January 2026
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
              
              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">1. Introduction</h2>
                <p className="text-[#64748B] leading-relaxed">
                  CivilWire News (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                  information when you visit our website civilwire.news and use our services. 
                  Please read this privacy policy carefully. By accessing or using our website, 
                  you agree to the terms of this Privacy Policy.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">2. Information We Collect</h2>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  We may collect information about you in various ways:
                </p>
                <h3 className="font-semibold text-[#0A1628] mb-2">Personal Data</h3>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  When you register for an account, subscribe to our newsletter, or contact us, 
                  we may collect personally identifiable information such as:
                </p>
                <ul className="list-disc list-inside text-[#64748B] space-y-2 mb-4">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>State of residence</li>
                  <li>Payment information (for premium memberships)</li>
                </ul>
                
                <h3 className="font-semibold text-[#0A1628] mb-2">Automatically Collected Data</h3>
                <p className="text-[#64748B] leading-relaxed">
                  When you visit our website, we automatically collect certain information 
                  including your IP address, browser type, operating system, referring URLs, 
                  access times, and pages viewed.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">3. How We Use Your Information</h2>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  We may use the information we collect for various purposes, including:
                </p>
                <ul className="list-disc list-inside text-[#64748B] space-y-2">
                  <li>Providing and maintaining our services</li>
                  <li>Sending you newsletters and updates you have subscribed to</li>
                  <li>Processing premium membership payments</li>
                  <li>Responding to your inquiries and support requests</li>
                  <li>Improving our website and user experience</li>
                  <li>Analyzing usage patterns and trends</li>
                  <li>Protecting against fraudulent or unauthorized activity</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">4. Cookies and Tracking Technologies</h2>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to track activity on our 
                  website and store certain information. Cookies are files with a small amount 
                  of data that may include an anonymous unique identifier.
                </p>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  Types of cookies we use:
                </p>
                <ul className="list-disc list-inside text-[#64748B] space-y-2">
                  <li><strong>Essential cookies:</strong> Required for the website to function properly</li>
                  <li><strong>Analytics cookies:</strong> Help us understand how visitors use our site</li>
                  <li><strong>Preference cookies:</strong> Remember your settings and preferences</li>
                  <li><strong>Marketing cookies:</strong> Used to deliver relevant advertisements</li>
                </ul>
                <p className="text-[#64748B] leading-relaxed mt-4">
                  You can instruct your browser to refuse all cookies or indicate when a cookie 
                  is being sent. However, some features of our website may not function properly 
                  without cookies.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">5. Third-Party Services</h2>
                <p className="text-[#64748B] leading-relaxed">
                  We may use third-party services that collect, monitor, and analyze data to 
                  help us improve our service. These third parties have their own privacy 
                  policies addressing how they use such information. Third-party services we 
                  may use include analytics providers, payment processors, and advertising networks.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">6. Data Security</h2>
                <p className="text-[#64748B] leading-relaxed">
                  We implement appropriate technical and organizational security measures to 
                  protect your personal information against unauthorized access, alteration, 
                  disclosure, or destruction. However, no method of transmission over the 
                  Internet or electronic storage is 100% secure, and we cannot guarantee 
                  absolute security.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">7. Your Rights</h2>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  Depending on your location, you may have certain rights regarding your 
                  personal information, including:
                </p>
                <ul className="list-disc list-inside text-[#64748B] space-y-2">
                  <li>The right to access your personal information</li>
                  <li>The right to correct inaccurate information</li>
                  <li>The right to request deletion of your information</li>
                  <li>The right to opt out of marketing communications</li>
                  <li>The right to data portability</li>
                </ul>
                <p className="text-[#64748B] leading-relaxed mt-4">
                  To exercise these rights, please contact us at info@civilwire.news.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">8. Children&apos;s Privacy</h2>
                <p className="text-[#64748B] leading-relaxed">
                  Our website is not intended for children under 18 years of age. We do not 
                  knowingly collect personal information from children. If you are a parent 
                  or guardian and believe your child has provided us with personal information, 
                  please contact us so we can delete such information.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">9. Changes to This Policy</h2>
                <p className="text-[#64748B] leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of 
                  any changes by posting the new Privacy Policy on this page and updating the 
                  &quot;Last updated&quot; date. You are advised to review this Privacy Policy 
                  periodically for any changes.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">10. Contact Us</h2>
                <p className="text-[#64748B] leading-relaxed">
                  If you have questions about this Privacy Policy or our privacy practices, 
                  please contact us at:
                </p>
                <p className="text-[#0A1628] mt-4">
                  <strong>Email:</strong> info@civilwire.news
                </p>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
