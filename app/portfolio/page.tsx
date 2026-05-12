'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, 
  Pause, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Camera,
  Heart,
  Cake,
  Briefcase,
  Clapperboard,
  Filter,
  Grid3x3,
  LayoutGrid,
  ZoomIn
} from 'lucide-react'

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<'masonry' | 'grid'>('masonry')
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({})

  const portfolioItems = [
    // Weddings
    {
      id: 1,
      category: 'weddings',
      title: 'Royal Wedding Ceremony',
      client: 'Priya & Rajesh',
      location: 'Jaipur, Rajasthan',
      date: 'December 2024',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
      duration: '3:45',
      size: 'large'
    },
    {
      id: 2,
      category: 'weddings',
      title: 'Beach Wedding Highlights',
      client: 'Sarah & Michael',
      location: 'Goa',
      date: 'November 2024',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/399665233.sd.mp4?s=23918c1d8c3c6c3f9c9f3e3c5e5e3e3c3e3c3e3c&profile_id=164',
      duration: '4:20',
      size: 'medium'
    },
    {
      id: 3,
      category: 'weddings',
      title: 'Traditional Wedding Film',
      client: 'Anjali & Vikram',
      location: 'Udaipur',
      date: 'October 2024',
      image: 'https://images.unsplash.com/photo-1532712938312-e59b193c3b7e?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
      duration: '5:30',
      size: 'small'
    },
    // Birthdays
    {
      id: 4,
      category: 'birthdays',
      title: 'First Birthday Celebration',
      client: 'Aarav\'s Birthday',
      location: 'Mumbai',
      date: 'December 2024',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/399665233.sd.mp4?s=23918c1d8c3c6c3f9c9f3e3c5e5e3e3c3e3c3e3c&profile_id=164',
      duration: '2:15',
      size: 'medium'
    },
    {
      id: 5,
      category: 'birthdays',
      title: 'Surprise Birthday Party',
      client: 'Neha\'s 30th',
      location: 'Delhi',
      date: 'November 2024',
      image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
      duration: '3:00',
      size: 'small'
    },
    // Fashion
    {
      id: 6,
      category: 'fashion',
      title: 'Luxury Fashion Campaign',
      client: 'Designer Label X',
      location: 'Studio Shoot',
      date: 'December 2024',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/399665233.sd.mp4?s=23918c1d8c3c6c3f9c9f3e3c5e5e3e3c3e3c3e3c&profile_id=164',
      duration: '1:45',
      size: 'large'
    },
    {
      id: 7,
      category: 'fashion',
      title: 'Bridal Fashion Shoot',
      client: "Designer Bride Collection",
      location: 'Rajasthan',
      date: 'October 2024',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
      duration: '2:30',
      size: 'medium'
    },
    {
      id: 8,
      category: 'fashion',
      title: 'Editorial Fashion Film',
      client: 'Vogue India',
      location: 'Mumbai Studio',
      date: 'September 2024',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/399665233.sd.mp4?s=23918c1d8c3c6c3f9c9f3e3c5e5e3e3c3e3c3e3c&profile_id=164',
      duration: '2:00',
      size: 'small'
    },
    // Ads
    {
      id: 9,
      category: 'ads',
      title: 'Brand Commercial',
      client: 'Luxury Watch Brand',
      location: 'Multiple Locations',
      date: 'November 2024',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
      duration: '0:60',
      size: 'medium'
    },
    {
      id: 10,
      category: 'ads',
      title: 'Social Media Reel',
      client: 'Beauty Brand Y',
      location: 'Studio',
      date: 'December 2024',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/399665233.sd.mp4?s=23918c1d8c3c6c3f9c9f3e3c5e5e3e3c3e3c3e3c&profile_id=164',
      duration: '0:30',
      size: 'small'
    },
    {
      id: 11,
      category: 'weddings',
      title: 'Destination Wedding',
      client: 'Riya & Karan',
      location: 'Kerala',
      date: 'August 2024',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9db064f3f355c3ad4d26&profile_id=164',
      duration: '6:15',
      size: 'large'
    },
    {
      id: 12,
      category: 'birthdays',
      title: '50th Anniversary Party',
      client: 'Gupta Family',
      location: 'Delhi',
      date: 'October 2024',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
      videoPreview: 'https://player.vimeo.com/external/399665233.sd.mp4?s=23918c1d8c3c6c3f9c9f3e3c5e5e3e3c3e3c3e3c&profile_id=164',
      duration: '2:45',
      size: 'medium'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Work', icon: Camera },
    { id: 'weddings', name: 'Weddings', icon: Heart },
    { id: 'birthdays', name: 'Birthdays', icon: Cake },
    { id: 'fashion', name: 'Fashion', icon: Briefcase },
    { id: 'ads', name: 'Ads & Reels', icon: Clapperboard }
  ]

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory)

  const getSizeClass = (size: string) => {
    if (viewMode === 'grid') return 'col-span-1'
    switch(size) {
      case 'large': return 'md:col-span-2 md:row-span-2'
      case 'medium': return 'md:col-span-1 md:row-span-1'
      default: return 'col-span-1'
    }
  }

  const handleVideoPlay = (id: number) => {
    if (videoRefs.current[id]) {
      const video = videoRefs.current[id]
      if (video?.paused) {
        video.play()
      } else {
        video?.pause()
      }
    }
  }

  const openLightbox = (item: any) => {
    setSelectedItem(item)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelectedItem(null)
    document.body.style.overflow = 'auto'
  }

  return (
    <section className="relative min-h-screen bg-[#EAE4DF] py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#D8CBC2]/10 -skew-x-12 translate-x-1/2" />
      
      <div className="relative container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E89A6B]/10 text-[#E89A6B] text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            The Collection
          </span>
          
          <h1 className="text-4xl md:text-6xl font-bold text-[#1F1F1F] tracking-tight mb-6">
            Cinematic <span className="text-[#E89A6B]">Masterpieces</span>
          </h1>
          
          <p className="text-lg text-[#6E6E6E] max-w-2xl mx-auto leading-relaxed">
            A curated archive of our most evocative visual stories, captured with precision and artistic intent.
          </p>
        </motion.div>

        {/* Filters & View Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16"
        >
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category.id
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                    isActive
                      ? 'bg-[#1F1F1F] text-[#EAE4DF] shadow-xl'
                      : 'bg-white/40 text-[#6E6E6E] hover:bg-white/60'
                  }`}
                >
                  {category.name}
                </button>
              )
            })}
          </div>

          {/* View Toggle */}
          <div className="flex gap-2 bg-white/40 p-1.5 rounded-2xl border border-white/60 shadow-sm">
            <button
              onClick={() => setViewMode('masonry')}
              className={`p-3 rounded-xl transition-all duration-300 ${
                viewMode === 'masonry'
                  ? 'bg-[#1F1F1F] text-[#EAE4DF] shadow-md'
                  : 'text-[#6E6E6E] hover:bg-white/40'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-xl transition-all duration-300 ${
                viewMode === 'grid'
                  ? 'bg-[#1F1F1F] text-[#EAE4DF] shadow-md'
                  : 'text-[#6E6E6E] hover:bg-white/40'
              }`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-min`}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className={`group relative rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700 ${getSizeClass(item.size)}`}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => {
                  setHoveredId(null)
                  if (videoRefs.current[item.id]) {
                    videoRefs.current[item.id]?.pause()
                  }
                }}
                onClick={() => openLightbox(item)}
              >
                {/* Image & Video Container */}
                <div className="relative aspect-square">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  
                  {/* Video Preview */}
                  <video
                    ref={el => { videoRefs.current[item.id] = el }}
                    src={item.videoPreview}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                      hoveredId === item.id ? 'opacity-100' : 'opacity-0'
                    }`}
                    loop
                    muted
                    playsInline
                  />
                  
                  {/* Premium Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/80 via-[#1F1F1F]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content Overlay */}
                  <div className={`absolute inset-0 flex flex-col justify-end p-8 transition-all duration-700 ${
                    hoveredId === item.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/40">
                        <Play className="w-4 h-4 text-white fill-current" />
                      </div>
                      <span className="text-white text-xs font-bold tracking-widest">{item.duration}</span>
                    </div>
                    <h3 className="text-white font-bold text-2xl mb-2">{item.title}</h3>
                    <p className="text-[#E89A6B] text-xs font-bold uppercase tracking-widest">{item.client}</p>
                    <div className="flex items-center gap-2 mt-4 text-white/60 text-[10px] font-bold uppercase tracking-tighter">
                      <span>{item.location}</span>
                      <span className="w-1 h-1 rounded-full bg-[#E89A6B]" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-widest border border-white/30">
                    {categories.find(c => c.id === item.category)?.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32"
          >
            <div className="w-20 h-20 bg-white/40 rounded-full flex items-center justify-center mx-auto mb-6">
              <Camera className="w-8 h-8 text-[#6E6E6E]" />
            </div>
            <h3 className="text-xl font-bold text-[#1F1F1F] mb-2">No masterpieces found</h3>
            <p className="text-[#6E6E6E]">Refine your selection to discover our work.</p>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#EAE4DF]/95 backdrop-blur-2xl flex items-center justify-center p-8"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-10 right-10 z-10 w-14 h-14 rounded-full bg-[#1F1F1F] text-white flex items-center justify-center hover:bg-[#E89A6B] transition-all duration-500 shadow-2xl"
            >
              <X className="w-6 h-6" />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-6xl w-full" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video rounded-[40px] overflow-hidden shadow-2xl shadow-[#1F1F1F]/20">
                <video
                  src={selectedItem.videoPreview}
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  playsInline
                />
              </div>
              
              <div className="mt-10 text-center">
                <span className="text-[#E89A6B] text-xs font-bold uppercase tracking-widest mb-2 block">{selectedItem.client}</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1F1F1F] tracking-tight">{selectedItem.title}</h2>
                <p className="text-[#6E6E6E] text-sm mt-4 font-medium">{selectedItem.location} • {selectedItem.date}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}