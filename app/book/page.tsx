'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Calendar, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  MessageCircle,
  Upload,
  Camera,
  Heart,
  Cake,
  Briefcase,
  Clapperboard,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Send,
  Clock,
  Users,
  DollarSign,
  FileText,
  X,
  Plus
} from 'lucide-react'

export default function BookingPage() {
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: '',
    email: '',
    phone: '',
    address: '',
    
    // Event Details
    eventType: '',
    eventDate: '',
    eventLocation: '',
    guestCount: '',
    budget: '',
    
    // Additional Services
    additionalServices: [] as string[],
    specialRequests: '',
    
    // Files
    referenceImages: [] as File[],
    
    // Terms
    agreeToTerms: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [uploadProgress, setUploadProgress] = useState(0)
  const [selectedPackage, setSelectedPackage] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const eventTypes = [
    { id: 'wedding', name: 'Wedding Photography & Videography', icon: Heart, price: '₹45,000 - ₹1,50,000' },
    { id: 'pre-wedding', name: 'Pre-Wedding Shoot', icon: Camera, price: '₹25,000 - ₹60,000' },
    { id: 'birthday', name: 'Birthday Party', icon: Cake, price: '₹15,000 - ₹40,000' },
    { id: 'corporate', name: 'Corporate Event', icon: Briefcase, price: '₹30,000 - ₹1,00,000' },
    { id: 'commercial', name: 'Commercial Shoot', icon: Clapperboard, price: 'Custom Quote' }
  ]

  const additionalServiceOptions = [
    { id: 'drone', name: 'Drone Coverage', price: '+ ₹15,000' },
    { id: 'highlight', name: 'Highlight Film (3-5 mins)', price: '+ ₹20,000' },
    { id: 'album', name: 'Premium Photo Album', price: '+ ₹8,000' },
    { id: 'live-stream', name: 'Live Streaming', price: '+ ₹25,000' },
    { id: 'same-day', name: 'Same-Day Edit', price: '+ ₹35,000' },
    { id: 'pre-wedding', name: 'Pre-Wedding Shoot Add-on', price: '+ ₹20,000' }
  ]

  const packages = [
    { id: 'basic', name: 'Basic', price: '₹45,000', features: ['4 Hours Coverage', '1 Photographer', '100+ Edited Photos', '2-Min Highlight Reel'] },
    { id: 'standard', name: 'Standard', price: '₹75,000', features: ['8 Hours Coverage', '2 Photographers', '300+ Edited Photos', '4-Min Highlight Reel', 'Drone Shots'] },
    { id: 'premium', name: 'Premium', price: '₹1,25,000', features: ['12 Hours Coverage', '3 Photographers', '500+ Edited Photos', '6-Min Highlight Reel', 'Drone + Cinematic', 'Photo Album'] }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleAdditionalServiceToggle = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      additionalServices: prev.additionalServices.includes(serviceId)
        ? prev.additionalServices.filter(s => s !== serviceId)
        : [...prev.additionalServices, serviceId]
    }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length > 0) {
      setFormData(prev => ({
        ...prev,
        referenceImages: [...prev.referenceImages, ...files]
      }))
    }
  }

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      referenceImages: prev.referenceImages.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Prepare email content
    const emailContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #7F00FF, #E100FF); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 10px 10px; }
          .section { margin-bottom: 20px; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
          .section h3 { color: #7F00FF; margin-top: 0; border-bottom: 2px solid #7F00FF; padding-bottom: 5px; }
          .label { font-weight: bold; color: #555; }
          .value { color: #333; margin-left: 10px; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>New Booking Request</h2>
            <p>StudioX Photography & Cinematography</p>
          </div>
          <div class="content">
            <div class="section">
              <h3>📋 Client Information</h3>
              <p><span class="label">Name:</span> <span class="value">${formData.fullName}</span></p>
              <p><span class="label">Email:</span> <span class="value">${formData.email}</span></p>
              <p><span class="label">Phone:</span> <span class="value">${formData.phone}</span></p>
              <p><span class="label">Address:</span> <span class="value">${formData.address}</span></p>
            </div>

            <div class="section">
              <h3>🎬 Event Details</h3>
              <p><span class="label">Event Type:</span> <span class="value">${eventTypes.find(e => e.id === formData.eventType)?.name || formData.eventType}</span></p>
              <p><span class="label">Event Date:</span> <span class="value">${formData.eventDate}</span></p>
              <p><span class="label">Event Location:</span> <span class="value">${formData.eventLocation}</span></p>
              <p><span class="label">Guest Count:</span> <span class="value">${formData.guestCount}</span></p>
              <p><span class="label">Budget:</span> <span class="value">${formData.budget}</span></p>
              <p><span class="label">Selected Package:</span> <span class="value">${packages.find(p => p.id === selectedPackage)?.name || 'Not selected'} - ${packages.find(p => p.id === selectedPackage)?.price || ''}</span></p>
            </div>

            <div class="section">
              <h3>✨ Additional Services</h3>
              ${formData.additionalServices.map(service => {
                const serviceInfo = additionalServiceOptions.find(s => s.id === service)
                return `<p>✓ ${serviceInfo?.name} ${serviceInfo?.price}</p>`
              }).join('')}
              ${formData.additionalServices.length === 0 ? '<p>No additional services selected</p>' : ''}
            </div>

            <div class="section">
              <h3>📝 Special Requests</h3>
              <p>${formData.specialRequests || 'No special requests'}</p>
            </div>

            <div class="section">
              <h3>📎 Reference Images</h3>
              <p>${formData.referenceImages.length} file(s) attached</p>
            </div>
          </div>
          <div class="footer">
            <p>This is an automated booking request from StudioX website.</p>
            <p>Please respond within 24 hours to confirm the booking.</p>
          </div>
        </div>
      </body>
      </html>
    `

    // Simulate API call to send email
    setTimeout(() => {
      clearInterval(interval)
      setUploadProgress(100)
      
      // Here you would actually send the email via your backend API
      console.log('Booking Data:', {
        ...formData,
        selectedPackage,
        emailContent
      })
      
      setIsSubmitting(false)
      setSubmitStatus('success')
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          address: '',
          eventType: '',
          eventDate: '',
          eventLocation: '',
          guestCount: '',
          budget: '',
          additionalServices: [],
          specialRequests: '',
          referenceImages: [],
          agreeToTerms: false
        })
        setSelectedPackage('')
      }, 3000)
    }, 2000)
  }

  return (
    <section className="relative min-h-screen bg-[#EAE4DF] py-32 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#D8CBC2]/20 -skew-x-12 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-[#E89A6B]/5 rounded-full blur-[120px]" />
      
      <div className="relative container mx-auto px-6 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E89A6B]/10 text-[#E89A6B] text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Inquiry form
          </span>
          
          <h1 className="text-4xl md:text-6xl font-bold text-[#1F1F1F] tracking-tight mb-6">
            Reserve Your <span className="text-[#E89A6B]">Moment</span>
          </h1>
          
          <p className="text-lg text-[#6E6E6E] max-w-2xl mx-auto leading-relaxed">
            Fill out the details below and we&apos;ll get back to you within 24 hours with a personalized proposal for your creative vision.
          </p>
        </motion.div>

        {/* Booking Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-white/40 backdrop-blur-xl rounded-[40px] p-8 md:p-12 border border-white/60 shadow-2xl shadow-[#1F1F1F]/5"
        >
          {/* Progress Indicator */}
          {isSubmitting && (
            <div className="mb-12">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#6E6E6E] mb-3">
                <span>Processing inquiry...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="h-1.5 bg-[#D8CBC2]/30 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#E89A6B] transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="space-y-16">
            {/* Personal Information */}
            <div className="space-y-8">
              <h2 className="text-xs font-bold text-[#1F1F1F] uppercase tracking-[0.3em] flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#E89A6B]"></span>
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#6E6E6E] uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/50 border border-[#D8CBC2] rounded-2xl text-[#1F1F1F] text-sm focus:outline-none focus:border-[#E89A6B] focus:ring-4 focus:ring-[#E89A6B]/5 transition-all placeholder:text-[#6E6E6E]/30"
                    placeholder="E.g. Alexander Knight"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#6E6E6E] uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/50 border border-[#D8CBC2] rounded-2xl text-[#1F1F1F] text-sm focus:outline-none focus:border-[#E89A6B] focus:ring-4 focus:ring-[#E89A6B]/5 transition-all placeholder:text-[#6E6E6E]/30"
                    placeholder="alex@studio.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#6E6E6E] uppercase tracking-widest ml-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/50 border border-[#D8CBC2] rounded-2xl text-[#1F1F1F] text-sm focus:outline-none focus:border-[#E89A6B] focus:ring-4 focus:ring-[#E89A6B]/5 transition-all placeholder:text-[#6E6E6E]/30"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#6E6E6E] uppercase tracking-widest ml-1">Location</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-white/50 border border-[#D8CBC2] rounded-2xl text-[#1F1F1F] text-sm focus:outline-none focus:border-[#E89A6B] focus:ring-4 focus:ring-[#E89A6B]/5 transition-all placeholder:text-[#6E6E6E]/30"
                    placeholder="City, Country"
                  />
                </div>
              </div>
            </div>

            {/* Event Details */}
            <div className="space-y-8">
              <h2 className="text-xs font-bold text-[#1F1F1F] uppercase tracking-[0.3em] flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#E89A6B]"></span>
                Project Specifications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#6E6E6E] uppercase tracking-widest ml-1">Service Type</label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/50 border border-[#D8CBC2] rounded-2xl text-[#1F1F1F] text-sm focus:outline-none focus:border-[#E89A6B] focus:ring-4 focus:ring-[#E89A6B]/5 transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select Service</option>
                    {eventTypes.map(event => (
                      <option key={event.id} value={event.id}>{event.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#6E6E6E] uppercase tracking-widest ml-1">Preferred Date</label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/50 border border-[#D8CBC2] rounded-2xl text-[#1F1F1F] text-sm focus:outline-none focus:border-[#E89A6B] focus:ring-4 focus:ring-[#E89A6B]/5 transition-all cursor-pointer"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#6E6E6E] uppercase tracking-widest ml-1">Event Venue</label>
                  <input
                    type="text"
                    name="eventLocation"
                    value={formData.eventLocation}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/50 border border-[#D8CBC2] rounded-2xl text-[#1F1F1F] text-sm focus:outline-none focus:border-[#E89A6B] focus:ring-4 focus:ring-[#E89A6B]/5 transition-all placeholder:text-[#6E6E6E]/30"
                    placeholder="Venue Name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#6E6E6E] uppercase tracking-widest ml-1">Budget Range</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/50 border border-[#D8CBC2] rounded-2xl text-[#1F1F1F] text-sm focus:outline-none focus:border-[#E89A6B] focus:ring-4 focus:ring-[#E89A6B]/5 transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select Range</option>
                    <option value="25k-50k">₹25,000 - ₹50,000</option>
                    <option value="50k-75k">₹50,000 - ₹75,000</option>
                    <option value="75k-1lac">₹75,000 - ₹1,00,000</option>
                    <option value="1lac-1.5lac">₹1,00,000 - ₹1,50,000</option>
                    <option value="1.5lac+">₹1,50,000+</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Package Selection */}
            <div className="space-y-8">
              <h2 className="text-xs font-bold text-[#1F1F1F] uppercase tracking-[0.3em] flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#E89A6B]"></span>
                Curated Collections
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {packages.map(pkg => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`group p-8 rounded-[32px] border transition-all duration-500 text-left ${
                      selectedPackage === pkg.id
                        ? 'border-[#E89A6B] bg-white shadow-xl shadow-[#E89A6B]/10'
                        : 'border-[#D8CBC2] bg-white/30 hover:border-[#E89A6B]/50'
                    }`}
                  >
                    <h3 className="text-xs font-bold text-[#6E6E6E] uppercase tracking-widest mb-2 group-hover:text-[#E89A6B] transition-colors">{pkg.name}</h3>
                    <p className="text-3xl font-bold text-[#1F1F1F] mb-6 tracking-tight">{pkg.price}</p>
                    <ul className="space-y-3">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="text-[10px] font-bold text-[#1F1F1F]/60 uppercase tracking-widest flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-[#E89A6B]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </div>

            {/* Additional Services */}
            <div className="space-y-8">
              <h2 className="text-xs font-bold text-[#1F1F1F] uppercase tracking-[0.3em] flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#E89A6B]"></span>
                Bespoke Add-ons
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {additionalServiceOptions.map(service => (
                  <label
                    key={service.id}
                    className={`flex items-center justify-between p-5 rounded-2xl cursor-pointer transition-all duration-500 border ${
                      formData.additionalServices.includes(service.id)
                        ? 'bg-white border-[#E89A6B] shadow-lg shadow-[#E89A6B]/5'
                        : 'bg-white/20 border-[#D8CBC2] hover:border-[#E89A6B]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        formData.additionalServices.includes(service.id)
                          ? 'bg-[#E89A6B] border-[#E89A6B]'
                          : 'bg-white border-[#D8CBC2]'
                      }`}>
                        {formData.additionalServices.includes(service.id) && <CheckCircle className="w-3 h-3 text-white" />}
                      </div>
                      <input
                        type="checkbox"
                        checked={formData.additionalServices.includes(service.id)}
                        onChange={() => handleAdditionalServiceToggle(service.id)}
                        className="hidden"
                      />
                      <span className="text-[11px] font-bold text-[#1F1F1F] uppercase tracking-wider">{service.name}</span>
                    </div>
                    <span className="text-[10px] font-bold text-[#E89A6B]">{service.price}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Reference Images Upload */}
            <div className="space-y-8">
              <h2 className="text-xs font-bold text-[#1F1F1F] uppercase tracking-[0.3em] flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#E89A6B]"></span>
                Moodboard & Inspiration
              </h2>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="group border-2 border-dashed border-[#D8CBC2] rounded-[32px] p-12 text-center cursor-pointer hover:border-[#E89A6B] hover:bg-white/40 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-full bg-[#E89A6B]/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Upload className="w-8 h-8 text-[#E89A6B]" />
                </div>
                <p className="text-sm font-bold text-[#1F1F1F] uppercase tracking-widest mb-2">Upload Reference Images</p>
                <p className="text-xs text-[#6E6E6E]">Visual style, color palettes, or moodboard references (Max 10MB)</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
              
              {formData.referenceImages.length > 0 && (
                <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-4">
                  {formData.referenceImages.map((file, index) => (
                    <div key={index} className="relative group aspect-square">
                      <div className="w-full h-full rounded-2xl overflow-hidden bg-white shadow-md">
                        <Image
                          src={URL.createObjectURL(file)}
                          alt={`Reference ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#1F1F1F] text-white flex items-center justify-center hover:bg-[#E89A6B] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Special Requests */}
            <div className="space-y-8">
              <h2 className="text-xs font-bold text-[#1F1F1F] uppercase tracking-[0.3em] flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#E89A6B]"></span>
                Detailed Brief
              </h2>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleInputChange}
                rows={6}
                className="w-full px-8 py-6 bg-white/50 border border-[#D8CBC2] rounded-[32px] text-[#1F1F1F] text-sm focus:outline-none focus:border-[#E89A6B] focus:ring-4 focus:ring-[#E89A6B]/5 transition-all resize-none placeholder:text-[#6E6E6E]/30"
                placeholder="Share your story, specific requirements, or any creative vision you have for this project..."
              />
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-center gap-4 bg-[#D8CBC2]/10 p-6 rounded-2xl">
              <input
                type="checkbox"
                id="terms"
                checked={formData.agreeToTerms}
                onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                required
                className="w-5 h-5 accent-[#E89A6B] cursor-pointer"
              />
              <label htmlFor="terms" className="text-xs text-[#6E6E6E] leading-relaxed cursor-pointer select-none">
                I acknowledge that I have read and agree to the <a href="/terms" className="text-[#1F1F1F] font-bold hover:text-[#E89A6B] underline transition-colors">Terms of Service</a> and <a href="/privacy" className="text-[#1F1F1F] font-bold hover:text-[#E89A6B] underline transition-colors">Privacy Policy</a> regarding my data.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !formData.agreeToTerms}
              className="w-full relative group overflow-hidden px-10 py-6 bg-[#1F1F1F] text-white font-bold rounded-full transition-all duration-500 hover:bg-[#E89A6B] hover:shadow-2xl hover:shadow-[#E89A6B]/20 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-sm">
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Transmitting Request...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Inquiry
                  </>
                )}
              </span>
            </button>

            {/* Success Message Overlay */}
            <AnimatePresence>
              {submitStatus === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#EAE4DF]/80 backdrop-blur-md"
                >
                  <div className="bg-white p-12 rounded-[48px] shadow-2xl border border-[#D8CBC2] text-center max-w-lg">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-3xl font-bold text-[#1F1F1F] mb-4">Request Received</h3>
                    <p className="text-[#6E6E6E] leading-relaxed">
                      Thank you for your interest in StudioX. Our concierge team has been notified and will reach out to you personally within 24 hours to discuss your masterpiece.
                    </p>
                    <button 
                      onClick={() => setSubmitStatus('idle')}
                      className="mt-10 px-8 py-3 bg-[#1F1F1F] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#E89A6B] transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.form>

        {/* Contact Alternative */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-[11px] font-bold text-[#6E6E6E] uppercase tracking-[0.2em]">
            Immediate Consultation?{' '}
            <a href="https://wa.me/919876543210" className="text-[#E89A6B] hover:underline mx-2">
              WhatsApp Concierge
            </a>
            {' '}—{' '}
            <a href="tel:+919876543210" className="text-[#E89A6B] hover:underline mx-2">
              Call Direct
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
