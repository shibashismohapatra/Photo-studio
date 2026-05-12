'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  MessageCircle,
 
  ChevronRight,
  Heart,
  Camera,
  Sparkles,
  ArrowUp
} from 'lucide-react'

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showroom = {
    name: 'Main Studio',
    address: '123 Creative Street, Art District',
    landmark: 'Near City Mall',
    timings: 'Mon-Sun: 10:00 AM - 8:00 PM',
    phone: '+91 98765 43210',
    whatsapp: '919876543210',
    email: 'hello@studiox.com'
  }

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ]

  const services = [
    { name: 'Wedding Photography', href: '/services/wedding' },
    { name: 'Pre-Wedding Shoot', href: '/services/pre-wedding' },
    { name: 'Event Coverage', href: '/services/events' },
    { name: 'Commercial Shoots', href: '/services/commercial' },
    { name: 'Cinematic Reels', href: '/services/reels' }
  ]


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <>
      <footer className="relative bg-[#1F1F1F] text-[#EAE4DF] pt-24 pb-12 overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2" />
        
        <div className="relative container mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-20"
          >
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="space-y-8">
              
              <p className="text-[#EAE4DF]/60 leading-relaxed text-sm">
                A premier visual studio dedicated to capturing life&apos;s most extraordinary moments through a lens of sophistication and artistic excellence.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-8">
                Navigation
              </h3>
              <ul className="space-y-4">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-[#EAE4DF]/60 hover:text-[#E89A6B] transition-colors duration-300 text-sm font-medium flex items-center gap-2 group"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div variants={itemVariants}>
              <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-8">
                Services
              </h3>
              <ul className="space-y-4">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      href={service.href}
                      className="text-[#EAE4DF]/60 hover:text-[#E89A6B] transition-colors duration-300 text-sm font-medium flex items-center gap-2 group"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-8">
                Inquiries
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#E89A6B] mt-0.5" />
                  <div>
                    <p className="text-[#EAE4DF]/60 text-sm leading-relaxed">{showroom.address}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-[#E89A6B]" />
                  <a href={`tel:${showroom.phone}`} className="text-[#EAE4DF]/60 hover:text-[#E89A6B] transition-colors text-sm font-medium">
                    {showroom.phone}
                  </a>
                </div>
                
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-[#E89A6B]" />
                  <a href={`mailto:${showroom.email}`} className="text-[#EAE4DF]/60 hover:text-[#E89A6B] transition-colors text-sm font-medium">
                    {showroom.email}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] uppercase tracking-widest font-bold text-[#EAE4DF]/40"
          >
            <p>
              © {new Date().getFullYear()} StudioX. Capturing Eternity.
            </p>
            <div className="flex gap-8">
              <Link href="/privacy" className="hover:text-[#E89A6B] transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-[#E89A6B] transition-colors">
                Terms
              </Link>
            </div>
          </motion.div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-10 right-10 z-[80] w-14 h-14 rounded-full bg-[#E89A6B] text-white flex items-center justify-center shadow-2xl hover:bg-[#1F1F1F] transition-all duration-500 active:scale-90"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
      )}
    </>
  )
}