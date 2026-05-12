'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { 
  Calendar, 
  User, 
  Mail, 
  Phone, 
  DollarSign, 
  Camera, 
  Users, 
  Rocket, 
  Lightbulb,
  
  
  CheckCircle,
  Send,
  MessageCircle,
  Star,
  Play,
  Award,
  Clock,
  Heart
} from 'lucide-react'

export default function About() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    eventType: '',
    budget: '',
    message: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const sectionRef = React.useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const teamMembers = [
    {
      name: 'Rahul Sharma',
      role: 'Lead Cinematographer',
      experience: '8+ Years',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
      instagram: '@rahul.shoots',
      specialty: 'Wedding Cinematography'
    },
    {
      name: 'Priya Patel',
      role: 'Creative Director',
      experience: '10+ Years',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
      instagram: '@priya.creates',
      specialty: 'Creative Direction'
    },
    {
      name: 'Amit Kumar',
      role: 'Lead Photographer',
      experience: '6+ Years',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      instagram: '@amit.captures',
      specialty: 'Portrait & Candid'
    },
    {
      name: 'Neha Singh',
      role: 'Event Coordinator',
      experience: '7+ Years',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
      instagram: '@neha.plans',
      specialty: 'Event Management'
    }
  ]

  const whyChooseUs = [
    {
      icon: Camera,
      title: '4K Cinematic Quality',
      description: 'Crystal clear 4K resolution with cinematic color grading and professional editing'
    },
    {
      icon: Users,
      title: 'Professional Team',
      description: 'Experienced photographers, videographers, and creative directors'
    },
    {
      icon: Rocket,
      title: 'Fast Delivery',
      description: 'Quick turnaround time with previews within 48 hours'
    },
    {
      icon: Lightbulb,
      title: 'Creative Direction',
      description: 'Unique storytelling approach tailored to your vision'
    },
    {
      icon: Heart,
      title: 'Passionate Approach',
      description: 'We pour our heart into every project we take on'
    }
  ]

  const stats = [
    { value: '500+', label: 'Happy Couples', icon: Heart },
    { value: '1000+', label: 'Events Covered', icon: Calendar },
    { value: '8+', label: 'Years Experience', icon: Award },
    { value: '24/7', label: 'Client Support', icon: Clock }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
        setFormData({
          name: '',
          email: '',
          phone: '',
          eventDate: '',
          eventType: '',
          budget: '',
          message: ''
        })
      }, 3000)
    }, 1500)
  }

  const handleWhatsAppBooking = () => {
    const message = `Hi! I'm interested in booking a shoot.%0A%0A` +
      `Name: ${formData.name || '[Not provided]'}%0A` +
      `Event Type: ${formData.eventType || '[Not provided]'}%0A` +
      `Event Date: ${formData.eventDate || '[Not provided]'}%0A` +
      `Budget: ${formData.budget || '[Not provided]'}%0A%0A` +
      `Please share more details about your packages.`
    
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank')
  }

  return (
    <section ref={sectionRef} className="relative py-32 bg-[#EAE4DF] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-[#D8CBC2]/20 -skew-x-12 translate-x-1/2" />
      
      <div className="relative container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E89A6B]/10 text-[#E89A6B] text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            The Studio
          </span>
          
          <h2 className="text-4xl md:text-6xl font-bold text-[#1F1F1F] tracking-tight mb-6">
            Capturing Moments, <br />
            <span className="text-[#E89A6B]">Creating Memories</span>
          </h2>
          
          <p className="text-lg text-[#6E6E6E] max-w-2xl mx-auto leading-relaxed">
            We are a team of passionate visual storytellers dedicated to preserving your most precious moments with elegance and detail.
          </p>
        </motion.div>

        {/* Studio Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold text-[#1F1F1F]">A Journey of Passion</h3>
            <div className="space-y-6 text-[#6E6E6E] leading-relaxed text-lg">
              <p>
                Founded in 2016, StudioX began with a simple mission: to tell beautiful stories through the lens. What started as a passion project has now grown into one of the most sought-after photography and cinematography studios.
              </p>
              <p>
                Over the past 8 years, we have had the privilege of capturing over 1000+ events, from intimate gatherings to grand celebrations. Our team includes award-winning photographers and creative directors who share the same vision of excellence.
              </p>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/40 backdrop-blur-md rounded-3xl p-6 border border-white/60 shadow-sm">
                  <stat.icon className="w-6 h-6 text-[#E89A6B] mb-4" />
                  <div className="text-3xl font-bold text-[#1F1F1F]">{stat.value}</div>
                  <div className="text-[10px] font-bold text-[#6E6E6E] uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-[48px] overflow-hidden shadow-2xl shadow-[#1F1F1F]/10">
              <Image
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80"
                alt="Studio Story"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-lg flex items-center justify-center border border-white/50 hover:scale-110 transition-transform duration-500 shadow-xl cursor-pointer">
                  <Play className="w-8 h-8 text-white fill-current ml-1" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-[#1F1F1F] mb-4">The Creative Collective</h3>
            <p className="text-[#6E6E6E] max-w-2xl mx-auto">
              Our artists are dedicated to bringing your unique vision to life through a refined aesthetic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="group"
              >
                <div className="relative aspect-[3/4] rounded-[32px] overflow-hidden shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-2">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="mt-6 text-center">
                  <h4 className="text-xl font-bold text-[#1F1F1F]">{member.name}</h4>
                  <p className="text-[#E89A6B] text-xs font-bold uppercase tracking-widest mt-1">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-32 p-16 rounded-[64px] bg-[#1F1F1F] text-[#EAE4DF]"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Distinguished Excellence</h3>
            <p className="text-white/60 max-w-2xl mx-auto">
              What defines our commitment to your story.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {whyChooseUs.slice(0, 3).map((item, index) => (
              <motion.div
                key={index}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-[#E89A6B]" />
                </div>
                <h4 className="text-xl font-bold text-white">{item.title}</h4>
                <p className="text-white/60 leading-relaxed text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}