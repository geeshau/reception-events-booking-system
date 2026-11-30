"use client"

import { useState } from "react"
import {
  Calendar, DollarSign, Headphones, Plane, Play,
  MapPin, Star, Sun, ShoppingBag, Trophy,
  Palmtree, Sailboat, Glasses, Send,
  ChevronRight, Globe, Camera, Building, Heart
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  A. MINIMAL TOP HEADER                                              */
/* ------------------------------------------------------------------ */
function Header() {
  const links = ["Explore", "Tours", "Blog", "About", "Contact"]
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#E63946] flex items-center justify-center">
            <Globe className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-[15px] font-bold text-[#222] lowercase tracking-tight">let&apos;s go</span>
        </div>
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a key={l} href="#" className="text-[13px] font-medium text-[#222] hover:text-[#E63946] transition">
              {l}
            </a>
          ))}
          <div className="flex items-center gap-2 ml-4 text-xs text-[#7A828A]">
            <span>🇺🇸</span>
            <span>EN</span>
          </div>
        </nav>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/*  B. FULL-BLEED HERO & OVERLAPPING DESTINATION CARDS                 */
/* ------------------------------------------------------------------ */
function HeroSection() {
  const destinations = [
    { name: "Greece", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&h=400&fit=crop", sub: "Navagio Shipwreck Beach" },
    { name: "Sri Lanka", img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=600&h=400&fit=crop", sub: "Tropical paradise awaits" },
    { name: "UAE", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop", sub: "Luxury at its finest" },
  ]

  return (
    <section className="relative pt-16">
      {/* Hero image */}
      <div className="relative h-[85vh] min-h-[600px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1800&h=1000&fit=crop"
          alt="Santorini"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight">
            Discover new{" "}
            <span className="italic font-normal" style={{ fontFamily: "'Playfair Display', serif" }}>places!</span>
          </h1>
          <p className="mt-4 text-white/80 text-base sm:text-lg max-w-md">
            Unforgettable journeys. World-class destinations. Tailored for you.
          </p>
          <button className="mt-8 border-2 border-white text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-white hover:text-[#222] transition">
            Explore Now
          </button>
        </div>
      </div>

      {/* Overlapping destination cards */}
      <div className="max-w-5xl mx-auto px-6 -mt-24 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {destinations.map((d) => (
            <div key={d.name} className="group relative h-56 sm:h-64 rounded-xl overflow-hidden shadow-xl cursor-pointer">
              <img src={d.img} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <h3 className="text-white text-xl font-bold">{d.name}</h3>
                <div className="w-8 h-0.5 bg-[#E63946] mt-2" />
                <p className="text-white/60 text-xs mt-1">{d.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  C. VALUE PROPOSITION & 4-COLUMN ICON STRIP                         */
/* ------------------------------------------------------------------ */
function ValueProps() {
  const features = [
    { icon: Calendar, title: "Booking system", desc: "Easy reservations with instant confirmation for every destination." },
    { icon: DollarSign, title: "Right pricing", desc: "Transparent pricing with no hidden fees. Best price guaranteed." },
    { icon: Headphones, title: "24/7 assistance", desc: "Round-the-clock support wherever you are in the world." },
    { icon: Plane, title: "Convenient flight", desc: "Comfortable flights with premium airline partners worldwide." },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="w-10 h-0.5 bg-[#E63946] mx-auto mb-6" />
        <h2 className="text-2xl sm:text-3xl font-bold text-[#222] leading-snug max-w-lg mx-auto">
          World&apos;s best selection of the most popular travel destinations
        </h2>
      </div>
      <div className="max-w-5xl mx-auto px-6 mt-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        {features.map((f) => (
          <div key={f.title} className="text-center">
            <div className="w-14 h-14 rounded-full border-2 border-[#E63946] mx-auto flex items-center justify-center">
              <f.icon className="h-6 w-6 text-[#E63946]" strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 text-sm font-bold text-[#222]">{f.title}</h3>
            <p className="mt-2 text-xs text-[#7A828A] leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  D. PARIS PROMO BANNER + OVERLAPPING FEATURE CARDS                  */
/* ------------------------------------------------------------------ */
function ParisPromo() {
  const cards = [
    { bg: "bg-white", text: "text-[#222]", sub: "text-[#7A828A]", icon: Building, title: "How will a weekend be fun", desc: "Explore iconic landmarks, cozy cafés and unforgettable Parisian evenings." },
    { bg: "bg-[#F5F6F8]", text: "text-[#222]", sub: "text-[#7A828A]", icon: ShoppingBag, title: "Fashion week and shopping tour", desc: "Discover haute couture boutiques and world-famous fashion districts." },
    { bg: "bg-[#222]", text: "text-white", sub: "text-gray-400", icon: Trophy, title: "Where the best places are located", desc: "Curated guide to Paris's most exclusive and hidden spots." },
  ]

  return (
    <section className="relative">
      {/* Full-bleed banner */}
      <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1800&h=900&fit=crop"
          alt="Paris, Notre-Dame"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-md">
              <span className="inline-block bg-[#E63946] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded">
                Hot Offer
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold text-white leading-tight">
                Weekend in Europe, Paris
              </h2>
              <p className="mt-3 text-white/70 text-sm leading-relaxed max-w-sm">
                Immerse yourself in the romance of the City of Light with our exclusive weekend getaway packages.
              </p>
              <button className="mt-6 bg-[#3B5BFD] hover:bg-[#2A4AEC] text-white px-7 py-3 text-sm font-semibold transition rounded">
                View Offer
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 3-card strip */}
      <div className="max-w-5xl mx-auto px-6 -mt-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 shadow-xl rounded-xl overflow-hidden">
          {cards.map((c) => (
            <div key={c.title} className={`${c.bg} p-7 sm:p-8`}>
              <div className="w-12 h-12 rounded-full border-2 border-[#E63946] flex items-center justify-center mb-5">
                <c.icon className="h-5 w-5 text-[#E63946]" strokeWidth={1.5} />
              </div>
              <h3 className={`text-sm font-bold ${c.text} leading-snug`}>{c.title}</h3>
              <p className={`mt-2 text-xs ${c.sub} leading-relaxed`}>{c.desc}</p>
              <button className="mt-5 bg-[#E63946] hover:bg-[#D32D3A] text-white text-[11px] font-semibold px-5 py-2 rounded transition">
                More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  E. VIDEO SPOTLIGHT + KEY METRICS                                   */
/* ------------------------------------------------------------------ */
function VideoSpotlight() {
  const stats = [
    { value: "$394", label: "Average Tour Cost" },
    { value: "862", label: "Happy Clients" },
    { value: "32", label: "Hot Destinations" },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: image with play button */}
          <div className="md:col-span-7 relative z-10">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=500&fit=crop"
                alt="Colosseum, Rome"
                className="w-full h-72 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#3B5BFD] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="h-6 w-6 text-white ml-1" fill="white" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: description card */}
          <div className="md:col-span-6 md:col-start-7 md:-ml-10 bg-[#F5F6F8] rounded-xl p-8 sm:p-10 md:relative md:z-0">
            <div className="w-10 h-0.5 bg-[#E63946] mb-5" />
            <h2 className="text-xl sm:text-2xl font-bold text-[#222] leading-snug">
              Perfect place to spend your weekend
            </h2>
            <p className="mt-4 text-sm text-[#7A828A] leading-relaxed">
              Whether you&apos;re seeking ancient ruins, vibrant markets, or serene coastal retreats, our handpicked destinations promise unforgettable experiences for every kind of traveler.
            </p>
            <a href="#" className="mt-5 inline-block text-[#E63946] text-sm font-semibold hover:underline">
              View all →
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-3xl mx-auto text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#E63946]">{s.value}</p>
              <p className="mt-1 text-[10px] sm:text-xs font-semibold text-[#7A828A] uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  F. "OUR HOTTEST TOURS" 3-CARD GRID                                 */
/* ------------------------------------------------------------------ */
function HottestTours() {
  const tours = [
    { title: "Tropical Beach Escape", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop", price: "$299", rating: 5, desc: "Pristine white sand beaches and crystal-clear waters under swaying palms." },
    { title: "Royal Palace & Gardens", img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop", price: "$449", rating: 5, desc: "Explore grand architecture, manicured gardens and rich royal heritage." },
    { title: "Turquoise Lagoon Cruise", img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop", price: "$379", rating: 5, desc: "Sail through breathtaking turquoise waters on an intimate island-hopping adventure." },
  ]

  return (
    <section className="py-24 bg-[#F5F6F8]">
      <div className="max-w-5xl mx-auto px-6 text-center mb-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#222]">Our hottest tours</h2>
        <div className="w-10 h-0.5 bg-[#E63946] mx-auto mt-4" />
      </div>
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {tours.map((t) => (
          <div key={t.title} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
            <div className="h-48 overflow-hidden">
              <img src={t.img} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-5">
              <h3 className="text-sm font-bold text-[#222]">{t.title}</h3>
              <p className="mt-2 text-xs text-[#7A828A] leading-relaxed">{t.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-extrabold text-[#E63946]">{t.price}</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  G. CARIBBEAN PROMO BANNER + OVERLAPPING FEATURE CARDS              */
/* ------------------------------------------------------------------ */
function CaribbeanPromo() {
  const cards = [
    { bg: "bg-[#222]", text: "text-white", sub: "text-gray-400", icon: Sun, title: "Luxurious villas on the coast", desc: "Private beachfront villas with infinity pools and personal concierge." },
    { bg: "bg-[#F5F6F8]", text: "text-[#222]", sub: "text-[#7A828A]", icon: Heart, title: "Creating your individual holiday", desc: "Fully customizable itineraries tailored to your preferences." },
    { bg: "bg-white", text: "text-[#222]", sub: "text-[#7A828A]", icon: Sailboat, title: "Exclusive tours for VIP clients", desc: "Private yacht charters and invitation-only excursions." },
  ]

  return (
    <section className="relative">
      {/* Full-bleed banner */}
      <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1520454974749-611b7248ffdb?w=1800&h=900&fit=crop"
          alt="Caribbean beach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-end">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-md ml-auto text-right">
              <span className="inline-block bg-[#E63946] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded">
                Special
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold text-white leading-tight">
                Your Caribbean dream comes true
              </h2>
              <p className="mt-3 text-white/70 text-sm leading-relaxed">
                White sand, turquoise waters, and endless luxury await you in the heart of the Caribbean.
              </p>
              <button className="mt-6 bg-[#3B5BFD] hover:bg-[#2A4AEC] text-white px-7 py-3 text-sm font-semibold transition rounded">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 3-card strip */}
      <div className="max-w-5xl mx-auto px-6 -mt-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 shadow-xl rounded-xl overflow-hidden">
          {cards.map((c) => (
            <div key={c.title} className={`${c.bg} p-7 sm:p-8`}>
              <div className="w-12 h-12 rounded-full border-2 border-[#E63946] flex items-center justify-center mb-5">
                <c.icon className="h-5 w-5 text-[#E63946]" strokeWidth={1.5} />
              </div>
              <h3 className={`text-sm font-bold ${c.text} leading-snug`}>{c.title}</h3>
              <p className={`mt-2 text-xs ${c.sub} leading-relaxed`}>{c.desc}</p>
              <button className="mt-5 bg-[#E63946] hover:bg-[#D32D3A] text-white text-[11px] font-semibold px-5 py-2 rounded transition">
                More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  H. ASYMMETRIC PHOTO COLLAGE + SECONDARY METRICS                    */
/* ------------------------------------------------------------------ */
function PhotoCollage() {
  const stats = [
    { value: "243", label: "Countries Visited" },
    { value: "7519", label: "Photos Taken" },
    { value: "97", label: "Partner Hotels" },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: description card */}
          <div className="md:col-span-6 bg-[#F5F6F8] rounded-xl p-8 sm:p-10 md:relative md:z-0">
            <div className="w-10 h-0.5 bg-[#E63946] mb-5" />
            <h2 className="text-xl sm:text-2xl font-bold text-[#222] leading-snug">
              Travel around the world in 10 days
            </h2>
            <p className="mt-4 text-sm text-[#7A828A] leading-relaxed">
              From the sun-drenched coastlines of the Mediterranean to the snow-capped peaks of the Himalayas—our meticulously planned itineraries connect you with the most breathtaking corners of the globe.
            </p>
            <a href="#" className="mt-5 inline-block text-[#E63946] text-sm font-semibold hover:underline">
              Read more →
            </a>
          </div>

          {/* Right: overlapping photos */}
          <div className="md:col-span-7 md:col-start-6 md:-ml-10 relative z-10">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=700&h=450&fit=crop"
                alt="Palm tree beach"
                className="rounded-xl shadow-2xl w-full h-64 sm:h-80 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&h=300&fit=crop"
                alt="European coast"
                className="absolute -bottom-8 -left-8 w-40 sm:w-56 h-32 sm:h-40 rounded-xl shadow-xl object-cover border-4 border-white hidden sm:block"
              />
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-3 gap-6 max-w-3xl mx-auto text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#E63946]">{s.value}</p>
              <p className="mt-1 text-[10px] sm:text-xs font-semibold text-[#7A828A] uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  I. TRAVELLERS' NOTES — TESTIMONIALS                                */
/* ------------------------------------------------------------------ */
function Testimonials() {
  const reviews = [
    {
      name: "Sophie Laurent",
      role: "Travel Photographer",
      avatar: "SL",
      quote: "The attention to detail on every tour was impeccable. From boutique hotels to hidden local eateries, every recommendation was spot on. I've never felt so taken care of while traveling.",
      photos: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=100&h=100&fit=crop",
      ],
    },
    {
      name: "Marcus Chen",
      role: "Adventure Enthusiast",
      avatar: "MC",
      quote: "Absolutely life-changing experience! The Caribbean package exceeded every expectation. Crystal-clear waters, incredible food, and a perfectly balanced mix of adventure and relaxation.",
      photos: [
        "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=100&h=100&fit=crop",
      ],
    },
  ]

  return (
    <section className="py-24 bg-[#F5F6F8]">
      <div className="max-w-5xl mx-auto px-6 text-center mb-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#222]">Travellers&apos; notes</h2>
        <div className="w-10 h-0.5 bg-[#E63946] mx-auto mt-4" />
      </div>
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        {reviews.map((r) => (
          <div key={r.name} className="flex gap-5">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E63946] to-[#3B5BFD] flex items-center justify-center text-white font-bold text-sm">
                {r.avatar}
              </div>
            </div>
            <div>
              <p className="text-sm text-[#7A828A] italic leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
              <p className="mt-3 text-sm font-bold text-[#222]">{r.name}</p>
              <p className="text-xs text-[#7A828A]">{r.role}</p>
              <div className="flex gap-2 mt-4">
                {r.photos.map((p, i) => (
                  <img key={i} src={p} alt="Travel snapshot" className="w-14 h-14 rounded object-cover" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  J. SCENIC FOOTER & OVERLAPPING CONTACT FORM                        */
/* ------------------------------------------------------------------ */
function ScenicFooter() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" })

  return (
    <section className="relative">
      {/* Background image */}
      <div className="relative h-[80vh] min-h-[600px]">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&h=900&fit=crop"
          alt="Norwegian fjord"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80" />

        {/* Overlapping contact card */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center">
            Contact the agency
          </h2>
          <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="p-6 sm:p-8 space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border-b border-gray-200 pb-3 text-sm text-[#222] placeholder:text-[#7A828A] focus:border-[#E63946] focus:outline-none transition bg-transparent"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full border-b border-gray-200 pb-3 text-sm text-[#222] placeholder:text-[#7A828A] focus:border-[#E63946] focus:outline-none transition bg-transparent"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full border-b border-gray-200 pb-3 text-sm text-[#222] placeholder:text-[#7A828A] focus:border-[#E63946] focus:outline-none transition bg-transparent"
              />
              <textarea
                placeholder="Message"
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full border-b border-gray-200 pb-3 text-sm text-[#222] placeholder:text-[#7A828A] focus:border-[#E63946] focus:outline-none transition bg-transparent resize-none"
              />
            </div>
            <button className="w-full bg-[#E63946] hover:bg-[#D32D3A] text-white py-4 font-semibold text-sm uppercase tracking-wider transition">
              Send Request
            </button>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="bg-[#111] py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">© 2026 Let&apos;s Go Travel Agency. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {["Facebook", "Instagram", "Twitter", "YouTube"].map((s) => (
              <a key={s} href="#" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-[#E63946] hover:text-white transition text-[10px] font-bold">
                {s[0]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */
export default function TravelLandingPage() {
  return (
    <div className="min-h-screen bg-white text-[#222] antialiased" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Header />
      <HeroSection />
      <ValueProps />
      <ParisPromo />
      <VideoSpotlight />
      <HottestTours />
      <CaribbeanPromo />
      <PhotoCollage />
      <Testimonials />
      <ScenicFooter />
    </div>
  )
}
