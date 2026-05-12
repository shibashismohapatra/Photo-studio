'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Play, Camera, Sparkles, ChevronDown } from 'lucide-react'

export default function Hero() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [showScrollHint, setShowScrollHint] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Hide scroll hint after 5 seconds or on scroll
    const timer = setTimeout(() => setShowScrollHint(false), 5000)
    const handleScroll = () => setShowScrollHint(false)
    
    window.addEventListener('scroll', handleScroll)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Parallax effect on scroll
  useEffect(() => {
    const handleParallax = () => {
      const scrolled = window.scrollY
      const heroSection = document.getElementById('hero-section')
      if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`
      }
    }
    
    window.addEventListener('scroll', handleParallax)
    return () => window.removeEventListener('scroll', handleParallax)
  }, [])

  const stats = [
    { label: 'Happy Couples', value: '500+' },
    { label: 'Events Covered', value: '1000+' },
    { label: 'Years Experience', value: '8+' },
    { label: 'Award Winning', value: '15+' },
  ]

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#EAE4DF]">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#D8CBC2] opacity-20 -skew-x-12 translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#E89A6B]/10 text-[#E89A6B] text-xs font-bold uppercase tracking-widest mb-6">
                Premium Visual Studio
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#1F1F1F] leading-[1.1] tracking-tight mb-8">
                Capturing <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1F1F1F] to-[#6E6E6E]">
                  Timeless Stories
                </span>
              </h1>
              <p className="text-lg md:text-xl text-[#6E6E6E] max-w-xl mb-10 leading-relaxed">
                We craft cinematic experiences and breathtaking photography for those who value elegance, detail, and authentic emotion.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/book"
                  className="px-10 py-5 bg-[#1F1F1F] text-[#EAE4DF] rounded-full font-bold text-sm transition-all duration-300 hover:bg-[#E89A6B] hover:shadow-xl hover:shadow-[#E89A6B]/20 active:scale-95"
                >
                  Start Your Project
                </Link>
                <Link
                  href="/portfolio"
                  className="px-10 py-5 bg-white/40 backdrop-blur-md border border-white/60 text-[#1F1F1F] rounded-full font-bold text-sm transition-all duration-300 hover:bg-white/60 active:scale-95 shadow-sm"
                >
                  View Work
                </Link>
              </div>

              {/* Minimal Stats */}
              <div className="grid grid-cols-3 gap-8 mt-16 pt-10 border-t border-[#D8CBC2]">
                <div>
                  <div className="text-2xl font-bold text-[#1F1F1F]">500+</div>
                  <div className="text-xs text-[#6E6E6E] uppercase tracking-wider font-medium">Clients</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1F1F1F]">12+</div>
                  <div className="text-xs text-[#6E6E6E] uppercase tracking-wider font-medium">Awards</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1F1F1F]">100%</div>
                  <div className="text-xs text-[#6E6E6E] uppercase tracking-wider font-medium">Passion</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Visual Element */}
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[4/5] w-full max-w-md mx-auto"
            >
              <div className="absolute inset-0 bg-[#D8CBC2] rounded-[40px] rotate-3 -z-10" />
              <div className="absolute inset-0 border-2 border-white/40 rounded-[40px] -rotate-3 -z-10" />
              
              <div className="w-full h-full rounded-[40px] overflow-hidden shadow-2xl shadow-[#1F1F1F]/10 relative">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/hero-vv.mp4" type="video/mp4" />
                </video>
                {/* Subtle glass overlay on video */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/20 to-transparent pointer-events-none" />
                
                {/* Floating badge */}
                <div className="absolute bottom-8 left-8 right-8 p-4 glass-card rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#E89A6B] flex items-center justify-center">
                    <Play className="w-4 h-4 text-white fill-current" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1F1F1F]">Cinematic Reel 2024</div>
                    <div className="text-[10px] text-[#6E6E6E]">Click to watch highlights</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#1F1F1F] to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1F1F1F]">Scroll</span>
      </motion.div>
    </section>
  )
}