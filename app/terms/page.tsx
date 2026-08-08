import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FileText } from "lucide-react"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "CivilWire News terms of service - rules and guidelines for using our platform.",
}

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-[#0A1628] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#0066FF] rounded-full flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Terms of Service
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
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">1. Acceptance of Terms</h2>
                <p className="text-[#64748B] leading-relaxed">
                  By accessing or using CivilWire News (&quot;the Service&quot;), you agree to be bound 
                  by these Terms of Service (&quot;Terms&quot;). If you disagree with any part of these 
                  terms, you may not access the Service. These Terms apply to all visitors, 
                  users, and others who access or use the Service.
                </p>
              </div>

              <div className="bg-[#CC0000]/10 border border-[#CC0000]/20 rounded-lg p-6">
                <h2 className="text-xl font-bold text-[#CC0000] mb-4">2. Educational Purpose Disclaimer</h2>
                <p className="text-[#0A1628] leading-relaxed mb-4">
                  <strong>IMPORTANT: CivilWire News is for informational and educational purposes only.</strong>
                </p>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  The content provided on this website, including but not limited to videos, 
                  articles, checklists, and other materials, is intended solely for general 
                  educational and informational purposes. This content:
                </p>
                <ul className="list-disc list-inside text-[#64748B] space-y-2">
                  <li>Does NOT constitute legal advice</li>
                  <li>Does NOT create an attorney-client relationship</li>
                  <li>Should NOT be relied upon as a substitute for professional legal counsel</li>
                  <li>May NOT reflect the most current legal developments in your state</li>
                  <li>May NOT apply to your specific situation</li>
                </ul>
                <p className="text-[#0A1628] leading-relaxed mt-4 font-semibold">
                  Always consult a licensed attorney in your state for legal advice specific 
                  to your situation.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">3. Not Legal Advice</h2>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  Nothing on CivilWire News constitutes legal advice. The information provided 
                  is general in nature and may not apply to your specific circumstances. Laws 
                  vary significantly from state to state and change frequently.
                </p>
                <p className="text-[#64748B] leading-relaxed">
                  You should not act or refrain from acting based on any content on this 
                  website without seeking appropriate legal advice from a licensed attorney 
                  who is familiar with the relevant facts and laws in your jurisdiction.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">4. User Agreement</h2>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  By using this Service, you agree to:
                </p>
                <ul className="list-disc list-inside text-[#64748B] space-y-2">
                  <li>Use the Service only for lawful purposes</li>
                  <li>Not use the Service in any way that could damage or impair the Service</li>
                  <li>Not attempt to gain unauthorized access to any part of the Service</li>
                  <li>Not use the Service to transmit harmful or objectionable content</li>
                  <li>Provide accurate information when creating an account</li>
                  <li>Keep your account credentials confidential</li>
                  <li>Not share your premium membership with others</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">5. Intellectual Property</h2>
                <p className="text-[#64748B] leading-relaxed">
                  The Service and its original content, features, and functionality are owned 
                  by CivilWire News and are protected by international copyright, trademark, 
                  and other intellectual property laws. You may not reproduce, distribute, 
                  modify, create derivative works of, publicly display, publicly perform, 
                  republish, download, store, or transmit any materials from our Service 
                  without our prior written consent.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">6. User Content</h2>
                <p className="text-[#64748B] leading-relaxed">
                  If you submit content to our Service (such as comments or reviews), you 
                  grant us a non-exclusive, worldwide, royalty-free license to use, reproduce, 
                  modify, and distribute that content. You represent that you own or have the 
                  necessary rights to the content you submit.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">7. Premium Memberships</h2>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  If you purchase a premium membership:
                </p>
                <ul className="list-disc list-inside text-[#64748B] space-y-2">
                  <li>You agree to pay all applicable fees</li>
                  <li>Subscriptions renew automatically unless cancelled</li>
                  <li>You may cancel at any time through your account settings</li>
                  <li>Refunds are subject to our refund policy</li>
                  <li>We reserve the right to change pricing with notice</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">8. Attorney Directory</h2>
                <p className="text-[#64748B] leading-relaxed">
                  Our attorney directory is provided as a resource for users to find legal 
                  professionals. CivilWire News does not endorse any attorney listed and makes 
                  no representations about their qualifications, experience, or suitability for 
                  your needs. You are responsible for conducting your own due diligence before 
                  hiring any attorney.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">9. Limitation of Liability</h2>
                <p className="text-[#64748B] leading-relaxed mb-4">
                  To the maximum extent permitted by law, CivilWire News shall not be liable 
                  for any indirect, incidental, special, consequential, or punitive damages, 
                  including but not limited to:
                </p>
                <ul className="list-disc list-inside text-[#64748B] space-y-2">
                  <li>Loss of profits, data, or goodwill</li>
                  <li>Service interruption or computer damage</li>
                  <li>Any damages resulting from your use of or inability to use the Service</li>
                  <li>Any damages resulting from reliance on content provided through the Service</li>
                  <li>Any legal outcomes or decisions made based on our content</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">10. Disclaimer of Warranties</h2>
                <p className="text-[#64748B] leading-relaxed">
                  The Service is provided &quot;as is&quot; and &quot;as available&quot; without any warranties of 
                  any kind, either express or implied, including but not limited to warranties 
                  of merchantability, fitness for a particular purpose, or non-infringement. 
                  We do not warrant that the Service will be uninterrupted, secure, or error-free, 
                  or that any information provided through the Service is accurate or complete.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">11. Indemnification</h2>
                <p className="text-[#64748B] leading-relaxed">
                  You agree to indemnify, defend, and hold harmless CivilWire News and its 
                  officers, directors, employees, and agents from any claims, damages, losses, 
                  or expenses (including reasonable attorneys&apos; fees) arising from your use of 
                  the Service or violation of these Terms.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">12. Governing Law</h2>
                <p className="text-[#64748B] leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws 
                  of the United States, without regard to its conflict of law provisions. 
                  Any disputes arising from these Terms or your use of the Service shall be 
                  resolved in the appropriate courts.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">13. Changes to Terms</h2>
                <p className="text-[#64748B] leading-relaxed">
                  We reserve the right to modify these Terms at any time. We will notify users 
                  of any material changes by posting the new Terms on this page and updating 
                  the &quot;Last updated&quot; date. Your continued use of the Service after any changes 
                  constitutes acceptance of the new Terms.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0A1628] mb-4">14. Contact Us</h2>
                <p className="text-[#64748B] leading-relaxed">
                  If you have any questions about these Terms, please contact us at:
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
