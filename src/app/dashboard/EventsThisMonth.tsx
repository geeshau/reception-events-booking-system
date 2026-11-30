"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { Calendar, Clock, MapPin, ChevronLeft, ChevronRight, Users, Edit2 } from "react-feather"
import { Star } from "lucide-react"
import moment from "moment"
import EventEditModal from "@/components/EventEditModal"
import { useRouter } from "next/navigation"

// Fallback images for events without room images
const fallbackImages = [
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=500&fit=crop",
]

const badgeColors = ["bg-[#1366E6]", "bg-[#F97316]", "bg-[#10B981]", "bg-[#EF4444]", "bg-[#8B5CF6]"]

interface EventCardProps {
  event: any
  index: number
  onClick: (id: string | number) => void
  rooms?: any[]
}

function EventCard({ event, index, onClick, rooms = [] }: EventCardProps) {
  const router = useRouter()
  const date = event.date ? moment(event.date) : null
  let room = event.rooms || null
  if (!room && event.room_id) {
    room = rooms.find((r: any) => String(r.id) === String(event.room_id)) || null
  }
  const roomImage = room?.image_url || event.image_url || event.poster_url || fallbackImages[index % fallbackImages.length]

  // Days until event
  const daysUntil = () => {
    if (!event.date) return ""
    const now = moment().startOf("day")
    const eventDate = moment(event.date).startOf("day")
    const diff = eventDate.diff(now, "days")
    if (diff === 0) return "Today"
    if (diff === 1) return "Tomorrow"
    return `In ${diff} days`
  }

  return (
    <div
      onClick={() => onClick(event.id)}
      className="min-w-[260px] sm:min-w-[280px] snap-start flex-shrink-0 group cursor-pointer"
    >
      <div className="relative rounded-2xl overflow-hidden h-[340px] shadow-lg group-hover:shadow-xl transition-shadow">
        {/* Background Image */}
        <img
          src={roomImage}
          alt={room?.name || event.location || event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement
            if (!target.dataset.fallback) {
              target.dataset.fallback = "true"
              target.src = fallbackImages[index % fallbackImages.length]
            }
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
          <span className={`${badgeColors[index % badgeColors.length]} text-white text-xs font-bold px-2.5 py-1 rounded-full`}>
            {daysUntil()}
          </span>
          <button
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-1.5 rounded-full transition opacity-0 group-hover:opacity-100"
            onClick={(e) => {
              e.stopPropagation()
              router.push(`/edit-event/${event.id}`)
            }}
          >
            <Edit2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-base truncate">{event.title}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin className="h-3 w-3 text-white/70 flex-shrink-0" />
            <p className="text-white/70 text-xs truncate">{room?.name || event.location || "No location"}</p>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-white/80" />
              <span className="text-white font-semibold text-sm">
                {date ? date.format("MMM D") : "TBD"} • {event.start_time?.substring(0, 5) || "TBD"}
              </span>
            </div>
            {(event.expected_people || event.attendees || room?.capacity) ? (
              <div className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-white/80" />
                <span className="text-white text-sm font-semibold">{event.expected_people || event.attendees || room?.capacity}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                <span className="text-white text-sm font-semibold">New</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function EventsThisMonth({ events, clients = [], rooms = [] }: { events: any[], clients?: any[], rooms?: any[] }) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [selectedEventId, setSelectedEventId] = useState<string | number | null>(null)
  const now = moment().startOf('day')
  const upcomingEvents = events
    .filter((e) => {
      if (!e.date) return false
      const eventDate = moment(e.date).startOf('day')
      return eventDate.isSameOrAfter(now)
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' })
    }
  }

  if (upcomingEvents.length === 0) {
    return (
      <section className="mb-6 sm:mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="geo-accent" />
            <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">Upcoming Events</h2>
          </div>
        </div>
        <div className="bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-2xl p-8 text-center">
          <Calendar className="h-10 w-10 text-[#94A3B8] mx-auto mb-2" />
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">No upcoming events</p>
          <Link href="/add-event">
            <button className="mt-3 bg-[#1366E6] hover:bg-[#1059CC] text-white px-4 py-2 rounded-lg font-semibold text-sm transition">
              Create Event
            </button>
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="mb-6 sm:mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="geo-accent" />
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
            Upcoming Events <span className="text-[#94A3B8] font-normal text-sm ml-1">({upcomingEvents.length})</span>
          </h2>
        </div>
        <Link href="/calendar" className="text-sm font-semibold text-[#1366E6] hover:underline flex items-center gap-1">
          View Calendar <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="relative group">
        <button 
          onClick={() => scroll('left')} 
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-full p-2 shadow-lg hover:bg-[#F8FAFC] dark:hover:bg-[#334155] opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-4 h-4 text-[#0F172A] dark:text-white" />
        </button>
        <button 
          onClick={() => scroll('right')} 
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-full p-2 shadow-lg hover:bg-[#F8FAFC] dark:hover:bg-[#334155] opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-4 h-4 text-[#0F172A] dark:text-white" />
        </button>
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none' }}
        >
          {upcomingEvents.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} onClick={setSelectedEventId} rooms={rooms} />
          ))}
        </div>
      </div>
      <EventEditModal 
        eventId={selectedEventId} 
        isOpen={!!selectedEventId} 
        onClose={() => setSelectedEventId(null)} 
        clients={clients}
        rooms={rooms}
      />
    </section>
  )
}
