'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight,
  Award,
  Camera,
  Heart,
  Clock,
  MessageCircle,
  Calendar,
  Users,
  CheckCircle
} from 'lucide-react'

export default function CTASection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const testimonials = [
    {
      id: 1,
      name: 'Priya & Rajesh Sharma',
      role: 'Wedding Clients',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=200&q=80',
      rating: 5,
      quote: 'StudioX captured our wedding day absolutely perfectly! The team was professional, creative, and made us feel so comfortable. The cinematic highlight film brought tears to our eyes. Every moment was preserved beautifully.',
      date: 'December 2024',
      eventType: 'Wedding Photography & Videography'
    },
    {
      id: 2,
      name: 'Neha Gupta',
      role: 'Corporate Client',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      rating: 5,
      quote: 'The commercial shoot for our brand was outstanding! The team understood our vision perfectly and delivered high-quality content that exceeded our expectations. Professional, punctual, and creative.',
      date: 'November 2024',
      eventType: 'Commercial Photography'
    },
    {
      id: 3,
      name: 'Amit & Sneha Patel',
      role: 'Pre-Wedding Clients',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=200&q=80',
      rating: 5,
      quote: 'Our pre-wedding photoshoot was like a fairytale! The locations, the lighting, the direction - everything was magical. The team went above and beyond to make our experience memorable.',
      date: 'October 2024',
      eventType: 'Pre-Wedding Shoot'
    },
    {
      id: 4,
      name: 'Rahul Mehta',
      role: 'Birthday Event',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      rating: 4,
      quote: 'Amazing coverage of my daughter\'s birthday party! The candid shots captured genuine emotions, and the highlight reel was beautiful. Highly recommended for family events.',
      date: 'September 2024',
      eventType: 'Birthday Photography'
    },
    {
      id: 5,
      name: 'Kavita Singh',
      role: 'Product Launch',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      rating: 5,
      quote: 'The product photography for our e-commerce website is stunning! The team\'s attention to detail and creative angles made our products look premium. Will definitely work with them again.',
      date: 'August 2024',
      eventType: 'Product Photography'
    }
  ]

  const trustedPartners = [
    {
      name: 'Grand Hyatt',
      logo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=80',
      category: 'Hotels & Venues'
    },
    {
      name: 'Taj Hotels',
      logo: 'https://images.unsplash.com/photo-1584132967330-5e2e214b2f2a?w=200&q=80',
      category: 'Luxury Hotels'
    },
    {
      name: 'WeddingWire India',
      logo: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=200&q=80',
      category: 'Wedding Platform'
    },
    {
      name: 'ShaadiSaga',
      logo: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=200&q=80',
      category: 'Wedding Marketplace'
    },
    {
      name: 'Zomato Events',
      logo: 'https://images.unsplash.com/photo-1522336572468-97b06e8ef143?w=200&q=80',
      category: 'Event Management'
    },
    {
      name: 'Paytm Insider',
      logo: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=200&q=80',
      category: 'Ticketing Partner'
    }
  ]


  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleWhatsAppClick = () => {
    const message = "Hi! I'm interested in booking your photography/videography services. Could you please share more details about your packages?"
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <section ref={sectionRef} className="relative py-32 bg-[#EAE4DF] overflow-hidden">
      <div className="relative container mx-auto px-6">
        
        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#E89A6B]/10 text-[#E89A6B] text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Voices
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F1F1F] tracking-tight mb-4">
              Stories from our <span className="text-[#E89A6B]">Community</span>
            </h2>
            <p className="text-[#6E6E6E] max-w-2xl mx-auto text-lg leading-relaxed">
              We are honored to have played a part in these precious moments.
            </p>
          </div>

          {/* Testimonial Carousel */}
          <div className="max-w-5xl mx-auto relative px-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-white/40 backdrop-blur-md rounded-[40px] p-10 md:p-16 border border-white/60 shadow-xl shadow-[#1F1F1F]/5 text-center"
              >
                <Quote className="w-12 h-12 text-[#E89A6B]/20 mx-auto mb-8" />
                
                <p className="text-[#1F1F1F] text-xl md:text-2xl leading-relaxed mb-10 italic font-medium">
                  &ldquo;{testimonials[currentTestimonial].quote}&rdquo;
                </p>

                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <Image
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1F1F1F]">
                      {testimonials[currentTestimonial].name}
                    </h3>
                    <p className="text-[#E89A6B] text-xs font-bold uppercase tracking-widest">{testimonials[currentTestimonial].role}</p>
                    <div className="flex gap-1 justify-center mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < testimonials[currentTestimonial].rating
                              ? 'text-[#E89A6B] fill-current'
                              : 'text-[#D8CBC2]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white text-[#1F1F1F] flex items-center justify-center hover:bg-[#1F1F1F] hover:text-white transition-all duration-300 shadow-lg z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white text-[#1F1F1F] flex items-center justify-center hover:bg-[#1F1F1F] hover:text-white transition-all duration-300 shadow-lg z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>

        {/* Trusted Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-32 pt-24 border-t border-[#D8CBC2]/30"
        >
          <div className="text-center mb-16">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-[#6E6E6E]">Proudly Collaborated With</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center opacity-40 grayscale">
            {trustedPartners.map((partner, index) => (
              <div key={index} className="relative aspect-[3/2] flex items-center justify-center">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="relative bg-[#1F1F1F] rounded-[64px] p-12 md:p-24 overflow-hidden text-center shadow-2xl"
        >
          {/* Decorative backgrounds */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E89A6B]/5 -skew-x-12 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-1/3 h-full bg-white/5 skew-x-12 -translate-x-1/2" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#E89A6B]/20 text-[#E89A6B] text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
              Limited Availability
            </span>
            
            <h2 className="text-4xl md:text-7xl font-bold text-white tracking-tight mb-8">
              Ready to Capture Your <span className="text-[#E89A6B]">Legacy?</span>
            </h2>
            
            <p className="text-white/60 text-lg md:text-xl mb-12 leading-relaxed font-light">
              We specialize in turning fleeting moments into timeless visual narratives. Book a consultation today to discuss your next masterpiece.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/contact"
                className="px-12 py-5 bg-[#E89A6B] text-white font-bold rounded-full transition-all duration-300 hover:bg-white hover:text-[#1F1F1F] shadow-xl shadow-[#E89A6B]/20 active:scale-95 flex items-center justify-center gap-2"
              >
                Book Session
                <ChevronRight className="w-4 h-4" />
              </Link>
              <button
                onClick={handleWhatsAppClick}
                className="px-12 py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full transition-all duration-300 hover:bg-white/20 active:scale-95 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Chat with Us
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}