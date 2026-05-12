import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - Oasis Furniture',
  description: 'Privacy policy for Oasis Furniture showroom',
}

export default function PrivacyPage() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-8">
            Privacy Policy
          </h1>

          <div className="prose prose-invert prose-lg max-w-none text-gray-400 space-y-6">
            <p className="text-sm text-gray-500 font-sans">
              Last updated: April 8, 2026
            </p>

            <section>
              <h2 className="text-2xl font-bold text-purple-400 mb-4">
                Information We Collect
              </h2>
              <p>
                StudioX operates as a professional photography and cinematography studio. The information we collect is limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-400">
                <li>Contact information provided when you reach out to us via phone, email, or WhatsApp</li>
                <li>Information shared during consultations for shoot planning</li>
                <li>Basic website analytics (page views, device type) to improve our site</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-400 mb-4">
                How We Use Your Information
              </h2>
              <p>
                We use the information collected to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-400">
                <li>Respond to your shoot inquiries and provide quotes</li>
                <li>Coordinate shoot dates, locations, and creative direction</li>
                <li>Deliver final edited photos and cinematic films</li>
                <li>Send updates about new portfolios or special offers (only if you opt-in)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-400 mb-4">
                Data Sharing
              </h2>
              <p>
                We do not sell or rent your personal information to third parties. Information may be shared only with:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-400">
                <li>Third-party delivery services if physical products (albums/USBs) are sent</li>
                <li>Legal authorities if required by law</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-400 mb-4">
                Cookies and Analytics
              </h2>
              <p>
                Our website uses standard web analytics to understand visitor behavior and improve user experience. These tools may use cookies to collect anonymous data about your visit.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-400 mb-4">
                Your Rights
              </h2>
              <p>
                You have the right to access, correct, or request deletion of your personal information at any time.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-400 mb-4">
                Contact Us
              </h2>
              <p>
                For privacy-related questions, please contact us:
              </p>
              <ul className="list-none space-y-2 mt-4 text-gray-400">
                <li>Email: hello@studiox.com</li>
                <li>Phone: +91 98765 43210</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  )
}
