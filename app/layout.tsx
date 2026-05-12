import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'StudioX - Premium Video & Photography Studio | Weddings, Events & Commercial Shoots',
  description:
    'StudioX offers cinematic wedding videography, professional photoshoots, birthday coverage, and commercial video production. Capture your moments with premium quality and creative storytelling.',
  keywords:
    'video shooting, photography studio, wedding videography, birthday shoot, event photography, cinematic video, photoshoot studio, commercial video production',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="font-sans antialiased bg-[#EAE4DF] text-[#1F1F1F]">
        
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  )
}
