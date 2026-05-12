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
  Send,
  User,
  Calendar,
  Sparkles,
  CheckCircle,

  ArrowRight,
  Star
} from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const showroom = {
    name: 'Main Studio',
    address: '123 Creative Street, Art District',
    landmark: 'Near City Mall',
    timings: 'Mon-Sun: 10:00 AM - 8:00 PM',
    phone: '+91 98765 43210',
    email: 'hello@studiox.com',
    googleMapsUrl: 'https://maps.google.com',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.123456789!2d77.594566!3d12.971599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNCJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin'
  }

 
  const faqs = [
    {
      question: 'How do I book a session?',
      answer: 'You can book a session by filling out the contact form, calling us directly, or sending a message on WhatsApp. We\'ll get back to you within 24 hours.'
    },
    {
      question: 'What is the typical turnaround time?',
      answer: 'For photography, you\'ll receive a preview within 48 hours, with full delivery in 2-3 weeks. For videography, delivery typically takes 3-4 weeks for the final edited film.'
    },
    {
      question: 'Do you offer custom packages?',
      answer: 'Yes! We offer completely customized packages based on your specific requirements. Contact us for a personalized quote.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, bank transfers, UPI, and cash payments. A 30% advance is required to confirm your booking.'
    }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      setTimeout(() => {
        setSubmitStatus('idle')
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        })
      }, 3000)
    }, 1500)
  }

  const handleWhatsAppClick = () => {
    const message = `Hi! I'm interested in your photography/videography services. Could you please share more details?`
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <section ref={sectionRef} className="relative py-32 bg-[#EAE4DF] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#D8CBC2]/10 -skew-x-12 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-[#E89A6B]/5 rounded-full blur-[120px]" />
      
      <div className="relative container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E89A6B]/10 text-[#E89A6B] text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Inquiries
          </span>
          
          <h1 className="text-4xl md:text-6xl font-bold text-[#1F1F1F] tracking-tight mb-6">
            Let&apos;s Start a <span className="text-[#E89A6B]">Conversation</span>
          </h1>
          
          <p className="text-lg text-[#6E6E6E] max-w-2xl mx-auto leading-relaxed">
            Every masterpiece begins with a simple dialogue. Reach out to discuss your vision and let&apos;s create something extraordinary together.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/40 backdrop-blur-md rounded-[48px] p-10 md:p-16 border border-white/60 shadow-xl shadow-[#1F1F1F]/5"
          >
            <h2 className="text-2xl font-bold text-[#1F1F1F] mb-10 tracking-tight">Direct Inquiry</h2>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#1F1F1F] uppercase tracking-widest ml-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/60 border border-white/80 rounded-2xl text-[#1F1F1F] focus:outline-none focus:ring-2 focus:ring-[#E89A6B]/20 focus:border-[#E89A6B] transition-all placeholder:text-[#6E6E6E]/30"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#1F1F1F] uppercase tracking-widest ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/60 border border-white/80 rounded-2xl text-[#1F1F1F] focus:outline-none focus:ring-2 focus:ring-[#E89A6B]/20 focus:border-[#E89A6B] transition-all placeholder:text-[#6E6E6E]/30"
                    placeholder="john@studio.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#1F1F1F] uppercase tracking-widest ml-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-white/60 border border-white/80 rounded-2xl text-[#1F1F1F] focus:outline-none focus:ring-2 focus:ring-[#E89A6B]/20 focus:border-[#E89A6B] transition-all placeholder:text-[#6E6E6E]/30"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#1F1F1F] uppercase tracking-widest ml-1">
                    Nature of Inquiry
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-white/60 border border-white/80 rounded-2xl text-[#1F1F1F] focus:outline-none focus:ring-2 focus:ring-[#E89A6B]/20 focus:border-[#E89A6B] transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select Category</option>
                    <option value="booking">Wedding Film</option>
                    <option value="quote">Commercial Shoot</option>
                    <option value="support">Fashion Campaign</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#1F1F1F] uppercase tracking-widest ml-1">Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-6 py-4 bg-white/60 border border-white/80 rounded-2xl text-[#1F1F1F] focus:outline-none focus:ring-2 focus:ring-[#E89A6B]/20 focus:border-[#E89A6B] transition-all resize-none placeholder:text-[#6E6E6E]/30"
                  placeholder="Tell us about your artistic vision..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-5 bg-[#1F1F1F] text-white font-bold rounded-2xl transition-all duration-300 hover:bg-[#E89A6B] hover:shadow-2xl hover:shadow-[#E89A6B]/30 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Submit Inquiry
                  </>
                )}
              </button>

              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4 text-green-600 text-xs font-bold text-center"
                  >
                    Inquiry submitted successfully. Our curator will reach out shortly.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col gap-8"
          >
            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/40 backdrop-blur-md rounded-[32px] p-8 border border-white/60 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#E89A6B]/10 flex items-center justify-center mb-6">
                  <Phone className="w-5 h-5 text-[#E89A6B]" />
                </div>
                <h3 className="text-lg font-bold text-[#1F1F1F] mb-1">Call Us</h3>
                <p className="text-[#6E6E6E] text-xs font-medium mb-4 uppercase tracking-wider">Curator Availability: 10AM - 8PM</p>
                <a href="tel:+919876543210" className="text-xl font-bold text-[#1F1F1F] hover:text-[#E89A6B] transition-colors">
                  +91 98765 43210
                </a>
              </div>
              
              <div className="bg-white/40 backdrop-blur-md rounded-[32px] p-8 border border-white/60 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#E89A6B]/10 flex items-center justify-center mb-6">
                  <Mail className="w-5 h-5 text-[#E89A6B]" />
                </div>
                <h3 className="text-lg font-bold text-[#1F1F1F] mb-1">Email Us</h3>
                <p className="text-[#6E6E6E] text-xs font-medium mb-4 uppercase tracking-wider">For General Inquiries</p>
                <a href="mailto:hello@studiox.com" className="text-xl font-bold text-[#1F1F1F] hover:text-[#E89A6B] transition-colors">
                  hello@studiox.com
                </a>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center justify-between p-8 bg-[#1F1F1F] rounded-[32px] shadow-xl group transition-all duration-500 hover:shadow-2xl hover:shadow-[#1F1F1F]/20"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-white font-bold text-lg mb-1">Instant Concierge</h3>
                  <p className="text-white/40 text-xs font-medium uppercase tracking-widest">Connect via WhatsApp</p>
                </div>
              </div>
              <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-2 transition-transform" />
            </button>

            {/* Map */}
            <div className="bg-white/40 backdrop-blur-md rounded-[40px] overflow-hidden border border-white/60 shadow-sm grow">
              <div className="h-64 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
                <iframe
                  src={showroom.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
              <div className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#E89A6B]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#E89A6B]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1F1F1F] mb-1">The Studio</h3>
                    <p className="text-[#6E6E6E] text-sm font-medium leading-relaxed">{showroom.address}</p>
                    <div className="flex items-center gap-2 mt-4 text-[#1F1F1F] text-[10px] font-bold uppercase tracking-widest">
                      <Clock className="w-3.5 h-3.5 text-[#E89A6B]" />
                      {showroom.timings}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1F1F1F] mb-4 tracking-tight">Artistic Guidance</h2>
            <p className="text-[#6E6E6E] max-w-2xl mx-auto">
              Common inquiries regarding our creative process and logistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="p-8 bg-white/40 backdrop-blur-md rounded-[32px] border border-white/60 shadow-sm"
              >
                <h3 className="text-lg font-bold text-[#1F1F1F] mb-3">{faq.question}</h3>
                <p className="text-[#6E6E6E] text-sm leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}