"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, MapPin, CalendarDays, Clock, Users, Search, Star, Wifi, Headphones, Shield, RefreshCw, UtensilsCrossed, Quote, Send, ChevronLeft, ChevronRight, Sparkles, ChevronDown, X } from "lucide-react"
import { useState, useRef, useEffect } from "react"

const featuredVenues = [
  { name: "The Grand Summit Hall", type: "Auditorium", badge: "-20%", badgeColor: "bg-[#EF4444]", capacity: "Up to 300 Pax", price: "$250/hr", rating: 4.9, image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=500&fit=crop" },
  { name: "Apex Executive Boardroom", type: "Glass-walled Boardroom", badge: "Up to 20 Pax", badgeColor: "bg-[#1366E6]", capacity: "20 Seats", price: "$85/hr", rating: 4.8, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=500&fit=crop" },
  { name: "Horizon Innovation Studio", type: "Modular Workshop", badge: "-15%", badgeColor: "bg-[#F97316]", capacity: "50 Seats", price: "$110/hr", rating: 4.9, image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=500&fit=crop" },
  { name: "Skyline Terrace Pavilion", type: "Reception Lounge", badge: "-25%", badgeColor: "bg-[#10B981]", capacity: "Up to 200 Pax", price: "$190/hr", rating: 4.8, image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=500&fit=crop" },
  { name: "Nexus Training Suite", type: "Dual-projector Classroom", badge: "Up to 60 Pax", badgeColor: "bg-[#8B5CF6]", capacity: "60 Seats", price: "$95/hr", rating: 4.7, image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=500&fit=crop" },
]

const packages = [
  { name: "Executive Boardroom Day", ribbon: "Most Popular", ribbonColor: "bg-[#1366E6]", desc: "Full Day • Up to 16 Guests", oldPrice: "$680", price: "$499", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop" },
  { name: "Town Hall & Keynote Suite", ribbon: "Limited Offer", ribbonColor: "bg-[#EF4444]", desc: "Half Day • Up to 150 Guests", oldPrice: "$1,200", price: "$899", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=250&fit=crop" },
  { name: "Workshop & Breakout Bundle", ribbon: "New Bundle", ribbonColor: "bg-[#8B5CF6]", desc: "Full Day • 3 Rooms + Lunch", oldPrice: "$1,550", price: "$1,199", image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=250&fit=crop" },
]

const amenities = [
  { icon: Wifi, title: "Enterprise Wi-Fi", desc: "Dedicated 1Gbps Fiber", color: "bg-orange-50 text-[#F97316]" },
  { icon: Headphones, title: "On-Site AV Tech", desc: "4K Screens & Mics", color: "bg-green-50 text-[#10B981]" },
  { icon: Shield, title: "Instant Booking", desc: "Real-Time Calendar", color: "bg-red-50 text-[#EF4444]" },
  { icon: RefreshCw, title: "Flexible Changes", desc: "Free 24h Reschedule", color: "bg-teal-50 text-teal-600" },
  { icon: UtensilsCrossed, title: "Gourmet Catering", desc: "Custom Menus", color: "bg-purple-50 text-[#8B5CF6]" },
]

const testimonials = [
  { name: "Sophia Williams", role: "Event Director", text: "The check-in was seamless and the AV setup was world-class. Our 200-person conference ran without a hitch.", stars: 5 },
  { name: "James Anderson", role: "VP Operations", text: "Spotless rooms, professional staff, and the catering exceeded all expectations. We've booked our next 4 events here.", stars: 5 },
  { name: "Olivia Martinez", role: "HR Lead", text: "The flexible rescheduling policy saved us when plans changed last minute. Truly a partner, not just a venue.", stars: 5 },
]

const spaceCategories = [
  { label: "Meeting Rooms", color: "#1366E6", activeClasses: "text-[#1366E6] border-[#1366E6] bg-[#EFF6FF]" },
  { label: "Conference Halls", color: "#10B981", activeClasses: "text-[#10B981] border-[#10B981] bg-emerald-50" },
  { label: "Event Spaces", color: "#F97316", activeClasses: "text-[#F97316] border-[#F97316] bg-orange-50" },
  { label: "Training Labs", color: "#8B5CF6", activeClasses: "text-[#8B5CF6] border-[#8B5CF6] bg-violet-50" },
]

const guestLayouts = ["Theater", "Classroom", "U-Shape", "Boardroom", "Banquet", "Cocktail"]

export default function LandingHero() {
  const router = useRouter()
  const [venueScroll, setVenueScroll] = useState(0)

  // Booking search bar state
  const [activeTab, setActiveTab] = useState(0)
  const [location, setLocation] = useState("")
  const [roomSearch, setRoomSearch] = useState("")
  const [bookingDate, setBookingDate] = useState(() => {
    const d = new Date()
    return d.toISOString().split("T")[0]
  })
  const [startTime, setStartTime] = useState("09:00")
  const [endTime, setEndTime] = useState("17:00")
  const [guests, setGuests] = useState("")
  const [layout, setLayout] = useState("U-Shape")
  const [showLayoutDropdown, setShowLayoutDropdown] = useState(false)
  const layoutRef = useRef<HTMLDivElement>(null)

  // Close layout dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (layoutRef.current && !layoutRef.current.contains(e.target as Node)) {
        setShowLayoutDropdown(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (spaceCategories[activeTab]) params.set("type", spaceCategories[activeTab].label)
    if (location) params.set("location", location)
    if (roomSearch) params.set("q", roomSearch)
    if (bookingDate) params.set("date", bookingDate)
    if (startTime) params.set("start", startTime)
    if (endTime) params.set("end", endTime)
    if (guests) params.set("guests", guests)
    if (layout) params.set("layout", layout)
    router.push(`/rooms?${params.toString()}`)
  }

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return ""
    try {
      return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    } catch { return dateStr }
  }

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-[#0F172A] overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=800&fit=crop"
            alt="Modern conference room"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/90 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left Content */}
            <div>
              {/* Geometric accent */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-[2px] bg-[#1366E6]" />
                <div className="w-3 h-[2px] bg-[#F97316]" />
                <div className="w-1.5 h-[2px] bg-[#94A3B8]" />
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-tight tracking-tight">
                Book Inspiring Spaces{" "}
                <br className="hidden sm:block" />
                Host <span className="text-[#F97316]">Impactful</span> Events
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#94A3B8] max-w-lg leading-relaxed">
                Discover fully equipped meeting rooms, boardrooms, and conference halls tailored for productive teams and corporate gatherings.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/rooms">
                  <button className="flex items-center gap-2 bg-[#1366E6] hover:bg-[#1059CC] text-white px-6 py-3 rounded-lg font-semibold text-sm transition shadow-lg shadow-[#1366E6]/25 hover:shadow-xl">
                    Explore Venues
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Link>
                <Link href="/reports">
                  <button className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 px-6 py-3 rounded-lg font-semibold text-sm transition backdrop-blur-sm">
                    Corporate Packages
                  </button>
                </Link>
              </div>

              {/* Social Proof */}
              <div className="mt-10 flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`w-9 h-9 rounded-full border-2 border-[#0F172A] bg-gradient-to-br ${i === 1 ? 'from-blue-400 to-blue-600' : i === 2 ? 'from-orange-400 to-orange-600' : i === 3 ? 'from-green-400 to-green-600' : 'from-purple-400 to-purple-600'} flex items-center justify-center text-white text-xs font-bold`}>
                      {['SW', 'JA', 'OM', 'RK'][i - 1]}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-[#94A3B8]">
                  Trusted by <span className="text-white font-semibold">15,000+</span> businesses & event planners
                </p>
              </div>
            </div>

            {/* Right Floating Promo */}
            <div className="hidden lg:flex justify-end">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="h-5 w-5 text-[#F97316]" />
                    <span className="text-sm font-semibold text-white/80 uppercase tracking-wider">Corporate Offer</span>
                  </div>
                  <p className="text-3xl font-extrabold text-white">
                    Get up to <span className="text-[#F97316]">25% OFF</span>
                  </p>
                  <p className="text-sm text-[#94A3B8] mt-1">Full-day hall bookings</p>
                  <Link href="/rooms">
                    <button className="mt-4 w-full bg-[#F97316] hover:bg-[#EA6C0B] text-white py-2.5 rounded-lg font-semibold text-sm transition">
                      Claim Offer →
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        </section>

      {/* ===== BOOKING SEARCH BAR ===== */}
      <div className="relative -mt-14 z-10 mb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-xl border border-[#E2E8F0] dark:border-[#334155] p-4 sm:p-6">
            {/* Tabs */}
            <div className="flex gap-1 mb-4 overflow-x-auto pb-1">
              {spaceCategories.map((tab, i) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(i)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition ${
                    activeTab === i
                      ? `${tab.activeClasses} border-b-2`
                      : `hover:bg-[#F8FAFC] dark:hover:bg-[#334155]`
                  }`}
                  style={activeTab !== i ? { color: tab.color } : undefined}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              {/* Location */}
              <div className="flex items-center gap-2 px-3 py-2.5 bg-[#F8FAFC] dark:bg-[#0F172A] rounded-lg border border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#1366E6] focus-within:ring-1 focus-within:ring-[#1366E6]/30 transition">
                <MapPin className="h-4 w-4 text-[#94A3B8] flex-shrink-0" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location or venue"
                  className="text-sm text-[#0F172A] dark:text-white bg-transparent outline-none w-full placeholder:text-[#94A3B8]"
                />
                {location && (
                  <button onClick={() => setLocation("")} className="text-[#94A3B8] hover:text-[#475569]">
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Room Search */}
              <div className="flex items-center gap-2 px-3 py-2.5 bg-[#F8FAFC] dark:bg-[#0F172A] rounded-lg border border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#1366E6] focus-within:ring-1 focus-within:ring-[#1366E6]/30 transition">
                <Search className="h-4 w-4 text-[#94A3B8] flex-shrink-0" />
                <input
                  type="text"
                  value={roomSearch}
                  onChange={(e) => setRoomSearch(e.target.value)}
                  placeholder="Search rooms..."
                  className="text-sm text-[#0F172A] dark:text-white bg-transparent outline-none w-full placeholder:text-[#94A3B8]"
                />
                {roomSearch && (
                  <button onClick={() => setRoomSearch("")} className="text-[#94A3B8] hover:text-[#475569]">
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Date Picker */}
              <div className="flex items-center gap-2 px-3 py-2.5 bg-[#F8FAFC] dark:bg-[#0F172A] rounded-lg border border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#1366E6] focus-within:ring-1 focus-within:ring-[#1366E6]/30 transition">
                <CalendarDays className="h-4 w-4 text-[#94A3B8] flex-shrink-0" />
                <input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="text-sm text-[#0F172A] dark:text-white bg-transparent outline-none w-full [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute cursor-pointer"
                />
              </div>

              {/* Time Range */}
              <div className="flex items-center gap-1.5 px-3 py-2.5 bg-[#F8FAFC] dark:bg-[#0F172A] rounded-lg border border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#1366E6] focus-within:ring-1 focus-within:ring-[#1366E6]/30 transition">
                <Clock className="h-4 w-4 text-[#94A3B8] flex-shrink-0" />
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="text-sm text-[#0F172A] dark:text-white bg-transparent outline-none w-[68px] cursor-pointer"
                />
                <span className="text-[#94A3B8] text-xs">–</span>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="text-sm text-[#0F172A] dark:text-white bg-transparent outline-none w-[68px] cursor-pointer"
                />
              </div>

              {/* Guests + Layout */}
              <div ref={layoutRef} className="relative flex items-center gap-2 px-3 py-2.5 bg-[#F8FAFC] dark:bg-[#0F172A] rounded-lg border border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#1366E6] focus-within:ring-1 focus-within:ring-[#1366E6]/30 transition">
                <Users className="h-4 w-4 text-[#94A3B8] flex-shrink-0" />
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  placeholder="Guests"
                  className="text-sm text-[#0F172A] dark:text-white bg-transparent outline-none w-[52px] placeholder:text-[#94A3B8] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  onClick={() => setShowLayoutDropdown(!showLayoutDropdown)}
                  className="flex items-center gap-0.5 text-xs text-[#475569] dark:text-[#94A3B8] bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded px-1.5 py-0.5 hover:bg-[#F1F5F9] transition whitespace-nowrap"
                >
                  {layout}
                  <ChevronDown className="h-3 w-3" />
                </button>
                {showLayoutDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-lg shadow-lg z-20 py-1">
                    {guestLayouts.map((l) => (
                      <button
                        key={l}
                        onClick={() => { setLayout(l); setShowLayoutDropdown(false) }}
                        className={`w-full text-left px-3 py-1.5 text-sm hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition ${
                          layout === l ? "text-[#1366E6] font-semibold" : "text-[#475569] dark:text-[#94A3B8]"
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                className="w-full bg-[#1366E6] hover:bg-[#1059CC] text-white py-2.5 rounded-lg font-semibold text-sm transition shadow-md flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <Search className="h-4 w-4" />
                Check Availability
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== FEATURED VENUES ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="geo-accent" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">Featured Venues</h2>
          </div>
          <Link href="/rooms" className="text-sm font-semibold text-[#1366E6] hover:underline flex items-center gap-1">
            View All Spaces <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
            {featuredVenues.map((venue, i) => (
              <div key={i} className="min-w-[260px] sm:min-w-[280px] snap-start flex-shrink-0 group">
                <div className="relative rounded-2xl overflow-hidden h-[340px] shadow-lg group-hover:shadow-xl transition-shadow">
                  <img src={venue.image} alt={venue.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 right-3 flex justify-between">
                    <span className={`${venue.badgeColor} text-white text-xs font-bold px-2.5 py-1 rounded-full`}>
                      {venue.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-bold text-base">{venue.name}</h3>
                    <p className="text-white/70 text-xs mt-0.5">{venue.type}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-white font-semibold text-sm">Starting from {venue.price}</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                        <span className="text-white text-sm font-semibold">{venue.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CORPORATE PACKAGES ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          {/* Promo Banner */}
          <div className="bg-[#0F172A] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden lg:row-span-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#1366E6]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#F97316]/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <div className="geo-accent" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">Event Packages This Week</h2>
              <p className="text-[#94A3B8] text-sm mt-2">All-inclusive room, AV & catering bundles!</p>
              <Link href="/rooms">
                <button className="mt-6 bg-white text-[#0F172A] px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#F1F5F9] transition">
                  View Bundles →
                </button>
              </Link>
            </div>
          </div>

          {/* Package Cards */}
          {packages.map((pkg, i) => (
            <div key={i} className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-md overflow-hidden border border-[#E2E8F0] dark:border-[#334155] hover:shadow-lg transition-shadow group">
              <div className="relative h-40 overflow-hidden">
                <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className={`absolute top-3 left-3 ${pkg.ribbonColor} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full`}>
                  {pkg.ribbon}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-[#0F172A] dark:text-white">{pkg.name}</h3>
                <p className="text-xs text-[#94A3B8] mt-1">{pkg.desc}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-sm text-[#94A3B8] line-through">{pkg.oldPrice}</span>
                  <span className="text-lg font-extrabold text-[#0F172A] dark:text-white">{pkg.price}</span>
                </div>
                <Link href="/add-event" className="text-sm font-semibold text-[#1366E6] hover:underline mt-3 inline-block">
                  Book Package →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== AMENITIES STRIP ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {amenities.map((item, i) => (
            <div key={i} className="bg-white dark:bg-[#1E293B] rounded-xl border border-[#E2E8F0] dark:border-[#334155] p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.color} dark:bg-opacity-20`}>
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A] dark:text-white">{item.title}</p>
                <p className="text-xs text-[#94A3B8]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS + NEWSLETTER ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="geo-accent" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">What Event Organizers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 border border-[#E2E8F0] dark:border-[#334155] shadow-sm hover:shadow-md transition-shadow">
              <Quote className="h-8 w-8 text-[#1366E6] mb-4" />
              <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1366E6] to-[#0F172A] flex items-center justify-center text-white text-xs font-bold">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-white">{t.name}</p>
                  <p className="text-xs text-[#94A3B8]">{t.role}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mt-3">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
          ))}

          {/* Newsletter Card */}
          <div className="bg-[#1366E6] rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <h3 className="text-lg font-bold text-white">Get Corporate Rates & Venue Availability</h3>
              <p className="text-sm text-white/70 mt-2">Subscribe for seasonal event offers</p>
              <div className="mt-5 flex gap-2">
                <input
                  type="email"
                  placeholder="Enter work email"
                  className="flex-1 px-3 py-2.5 rounded-lg bg-white/90 text-[#0F172A] text-sm placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button className="bg-[#0F172A] hover:bg-[#1E293B] text-white p-2.5 rounded-lg transition">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
