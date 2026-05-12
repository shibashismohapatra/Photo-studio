'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { 
  Heart, 
  Camera, 
  Cake, 
  Briefcase, 
  Clapperboard,
  Sparkles,
  Play,
  Pause,
  ChevronRight,
  Star
} from 'lucide-react'

export default function ServicesSection() {
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [playingVideo, setPlayingVideo] = useState<number | null>(null)
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({})
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const services = [
    {
      id: 1,
      name: 'Wedding Videography',
      icon: Heart,
      shortDesc: 'Cinematic storytelling of your special day',
      description: 'Professional wedding coverage with cinematic storytelling, drone shots, and emotional highlights that capture every precious moment.',
      price: 'Starting from ₹45,000',
      duration: '8-10 hours coverage',
      videoPreview: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
      thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
      features: ['Full HD/4K', 'Drone Shots', 'Highlight Film', 'Raw Footage'],
      link: '/services/wedding',
      rating: 4.9,
      reviews: 128
    },
    {
      id: 2,
      name: 'Pre-Wedding Shoot',
      icon: Camera,
      shortDesc: 'Romantic moments before the big day',
      description: 'Beautiful pre-wedding photoshoots at dream locations with professional styling, props, and creative concepts.',
      price: 'Starting from ₹25,000',
      duration: '4-5 hours shoot',
      videoPreview: 'https://player.vimeo.com/external/399665233.sd.mp4?s=23918c1d8c3c6c3f9c9f3e3c5e5e3e3c3e3c3e3c&profile_id=164',
      thumbnail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80',
      features: ['3 Outfits', '2 Locations', 'Professional MUA', 'Album Design'],
      link: '/services/pre-wedding',
      rating: 4.8,
      reviews: 95
    },
    {
      id: 3,
      name: 'Birthday & Events',
      icon: Cake,
      shortDesc: 'Celebrate life\'s precious moments',
      description: 'Complete event coverage for birthdays, anniversaries, and corporate events with candid photography and cinematic edits.',
      price: 'Starting from ₹15,000',
      duration: '3-4 hours coverage',
      videoPreview: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
      thumbnail: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80',
      features: ['Candid Shots', 'Group Photos', 'Event Highlights', 'Digital Album'],
      link: '/services/events',
      rating: 4.7,
      reviews: 203
    },
    {
      id: 4,
      name: 'Product & Commercial',
      icon: Briefcase,
      shortDesc: 'Professional product photography',
      description: 'High-end product photography and commercial videos for brands, e-commerce, and advertising campaigns.',
      price: 'Custom Quote',
      duration: 'Per project basis',
      videoPreview: 'https://player.vimeo.com/external/399665233.sd.mp4?s=23918c1d8c3c6c3f9c9f3e3c5e5e3e3c3e3c3e3c&profile_id=164',
      thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
      features: ['Studio Setup', 'Post Production', '3D Rendering', 'Commercial Rights'],
      link: '/services/commercial',
      rating: 5.0,
      reviews: 47
    },
    {
      id: 5,
      name: 'Cinematic Reels / Ads',
      icon: Clapperboard,
      shortDesc: 'Engaging short-form content',
      description: 'Attention-grabbing reels and ads for social media, optimized for Instagram, YouTube, and other platforms.',
      price: 'Starting from ₹10,000',
      duration: '15-60 seconds',
      videoPreview: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
      thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80',
      features: ['Script Writing', 'Professional Editing', 'Music Licensing', 'Social Media Optimization'],
      link: '/services/reels',
      rating: 4.9,
      reviews: 156
    }
  ]

  const handleVideoPlay = (serviceId: number) => {
    if (playingVideo === serviceId) {
      videoRefs.current[serviceId]?.pause()
      setPlayingVideo(null)
    } else {
      if (playingVideo !== null) {
        videoRefs.current[playingVideo]?.pause()
      }
      videoRefs.current[serviceId]?.play()
      setPlayingVideo(serviceId)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
    }
  }

  return (
    <section ref={sectionRef} className="relative py-32 bg-[#EAE4DF] overflow-hidden">
      {/* Background Subtle Texture/Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1F1F1F 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
      
      <div className="relative container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E89A6B]/10 text-[#E89A6B] text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Our Expertise
          </span>
          
          <h2 className="text-4xl md:text-6xl font-bold text-[#1F1F1F] tracking-tight mb-6">
            Signature <span className="text-[#E89A6B]">Collections</span>
          </h2>
          
          <p className="text-lg text-[#6E6E6E] max-w-2xl mx-auto leading-relaxed">
            From cinematic wedding films to high-end commercial content, we deliver excellence through a refined artistic lens.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon
            const isHovered = hoveredService === service.id
            const isPlaying = playingVideo === service.id

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className="group relative"
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => {
                  setHoveredService(null)
                  if (isPlaying) {
                    videoRefs.current[service.id]?.pause()
                    setPlayingVideo(null)
                  }
                }}
              >
                {/* Card Content */}
                <div className="relative bg-white/40 backdrop-blur-md rounded-[24px] overflow-hidden border border-white/60 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-[#1F1F1F]/5 group-hover:-translate-y-2">
                  {/* Video/Image Container */}
                  <div className="relative h-60 overflow-hidden bg-[#D8CBC2]/20">
                    <Image
                      src={service.thumbnail}
                      alt={service.name}
                      fill
                      className={`object-cover transition-transform duration-1000 ${
                        isHovered ? 'scale-110' : 'scale-100'
                      }`}
                    />
                    
                    <video
                      ref={el => { videoRefs.current[service.id] = el }}
                      src={service.videoPreview}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                      loop
                      muted
                      playsInline
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Duration Badge */}
                    <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-[10px] font-bold text-white uppercase tracking-wider">
                      {service.duration}
                    </div>

                    {/* Play/Pause Interaction */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.button
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          onClick={() => handleVideoPlay(service.id)}
                          className="absolute inset-0 flex items-center justify-center z-10"
                        >
                          <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-lg flex items-center justify-center border border-white/50 shadow-lg">
                            {isPlaying ? (
                              <Pause className="w-6 h-6 text-white" />
                            ) : (
                              <Play className="w-6 h-6 text-white ml-1 fill-current" />
                            )}
                          </div>
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 rounded-2xl bg-[#E89A6B]/10">
                        <IconComponent className="w-6 h-6 text-[#E89A6B]" />
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F1F1F]">
                        <Star className="w-3.5 h-3.5 text-[#E89A6B] fill-current" />
                        {service.rating}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-[#1F1F1F] mb-2 tracking-tight">
                      {service.name}
                    </h3>
                    
                    <p className="text-[#6E6E6E] text-sm mb-6 leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-[#D8CBC2]/30">
                      <span className="text-lg font-bold text-[#1F1F1F]">{service.price.split('Starting from ')[1] || service.price}</span>
                      <Link
                        href={service.link}
                        className="w-10 h-10 rounded-full border border-[#D8CBC2] flex items-center justify-center text-[#1F1F1F] transition-all duration-300 hover:bg-[#1F1F1F] hover:text-white hover:border-[#1F1F1F]"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-20"
        >
          <Link
            href="/book"
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#1F1F1F] text-[#EAE4DF] font-bold rounded-full transition-all duration-300 hover:bg-[#E89A6B] hover:shadow-xl hover:shadow-[#E89A6B]/20 active:scale-95"
          >
            Explore All Services
            <ChevronRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}