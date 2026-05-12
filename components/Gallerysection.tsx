'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  MessageCircle,
  Navigation,
  Calendar,
  Star,
  Play,
  Pause,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  Video,
  Image as ImageIcon,
  Sparkles
} from 'lucide-react'

export default function ShowroomLocations() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos')
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const galleryItems = {
    photos: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
        title: 'Main Showroom Area',
        category: 'Studio Space'
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800&q=80',
        title: 'Wedding Setup',
        category: 'Event Space'
      },
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
        title: 'Photography Studio',
        category: 'Studio'
      },
      {
        id: 4,
        url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
        title: 'Client Meeting Area',
        category: 'Reception'
      },
      {
        id: 5,
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
        title: 'Wedding Gallery',
        category: 'Display'
      },
      {
        id: 6,
        url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
        title: 'Pre-Wedding Setup',
        category: 'Event Space'
      }
    ],
    videos: [
      {
        id: 1,
        url: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
        thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
        title: 'Studio Tour',
        duration: '2:30'
      },
      {
        id: 2,
        url: 'https://player.vimeo.com/external/399665233.sd.mp4?s=23918c1d8c3c6c3f9c9f3e3c5e5e3e3c3e3c3e3c&profile_id=164',
        thumbnail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
        title: 'Wedding Cinematic',
        duration: '3:15'
      }
    ]
  }

  const showrooms = [
    {
      id: 1,
      name: 'Main Studio',
      address: '123 Creative Street, Art District',
      landmark: 'Near City Mall',
      timings: 'Mon-Sun: 10:00 AM - 8:00 PM',
      phone: '+91 98765 43210',
      email: 'hello@studiox.com',
      googleMapsUrl: 'https://maps.google.com',
      features: ['4K Screening Room', 'Professional Lighting', 'Dressing Room', 'Props Library']
    },
    {
      id: 2,
      name: 'Event Studio',
      address: '456 Production Hub, Media City',
      landmark: 'Opposite Convention Center',
      timings: 'Mon-Sun: 9:00 AM - 9:00 PM',
      phone: '+91 98765 43211',
      email: 'events@studiox.com',
      googleMapsUrl: 'https://maps.google.com',
      features: ['Green Screen', 'Audio Studio', 'Editing Suites', 'Client Lounge']
    }
  ]

  const handleWhatsAppClick = () => {
    const message = "Hi! I'm interested in visiting your studio. Could you share more details about your services?"
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank')
  }

  const handleCallClick = () => {
    window.location.href = 'tel:+919876543210'
  }

  const openLightbox = (id: number) => {
    setSelectedImage(id)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  return (
    <section ref={sectionRef} className="relative py-32 bg-[#D8CBC2]/30 overflow-hidden">
      <div className="relative container mx-auto px-6 z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E89A6B]/10 text-[#E89A6B] text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Portfolio Showcase
          </span>
          
          <h2 className="text-4xl md:text-6xl font-bold text-[#1F1F1F] tracking-tight mb-6">
            Visual <span className="text-[#E89A6B]">Storytelling</span>
          </h2>
          
          <p className="text-lg text-[#6E6E6E] max-w-2xl mx-auto leading-relaxed">
            Step into our world of creativity through a curated selection of our finest work and studio spaces.
          </p>
        </motion.div>

        {/* Gallery Tabs */}
        <div className="flex justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab('photos')}
            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
              activeTab === 'photos'
                ? 'bg-[#1F1F1F] text-[#EAE4DF] shadow-lg'
                : 'bg-white/40 text-[#6E6E6E] hover:bg-white/60'
            }`}
          >
            Photography
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
              activeTab === 'videos'
                ? 'bg-[#1F1F1F] text-[#EAE4DF] shadow-lg'
                : 'bg-white/40 text-[#6E6E6E] hover:bg-white/60'
            }`}
          >
            Cinematography
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {activeTab === 'photos' && galleryItems.photos.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-square rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700"
              onClick={() => openLightbox(item.id)}
            >
              <Image
                src={item.url}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-8 left-8">
                  <span className="text-[10px] font-bold text-[#E89A6B] uppercase tracking-widest mb-1 block">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}

          {activeTab === 'videos' && galleryItems.videos.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-square rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700"
            >
              <Image
                src={item.thumbnail}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-lg flex items-center justify-center border border-white/50 scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                  <Play className="w-6 h-6 text-white fill-current ml-1" />
                </div>
              </div>
              <div className="absolute bottom-8 left-8">
                <h3 className="text-xl font-bold text-white tracking-tight">{item.title}</h3>
                <p className="text-white/70 text-sm">{item.duration}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#EAE4DF]/95 backdrop-blur-2xl flex items-center justify-center p-8"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-10 right-10 w-12 h-12 rounded-full bg-[#1F1F1F] text-white flex items-center justify-center hover:bg-[#E89A6B] transition-colors shadow-xl"
            >
              <X className="w-6 h-6" />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-6xl w-full aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl" 
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryItems.photos.find(i => i.id === selectedImage)?.url || ''}
                alt="Gallery Image"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}