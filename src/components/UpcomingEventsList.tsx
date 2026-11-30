"use client"

import * as React from "react"
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Calendar, CheckCircle, Users, ChevronRight, Edit2, ExternalLink, X, Clock, MapPin, AlignLeft, User } from 'react-feather'
import { Star } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { deleteEvent } from "@/app/actions/events"

// Rotating event card images for visual variety
const eventCardImages = [
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=500&fit=crop",
]

// Badge colors cycling for visual variety
const badgeColors = ["bg-[#1366E6]", "bg-[#F97316]", "bg-[#10B981]", "bg-[#EF4444]", "bg-[#8B5CF6]"]

export default function UpcomingEventsList({ events }: { events: any[] }) {
  const router = useRouter()
  const [selectedEvent, setSelectedEvent] = React.useState<any | null>(null)

  const handleEventClick = (event: any) => {
    setSelectedEvent(event)
  }

  const handleDelete = async (id: number | string) => {
    if (!confirm("Are you sure you want to delete this event?")) return
    try {
      await deleteEvent(id)
      setSelectedEvent(null)
    } catch(err) {
      console.error(err)
      alert("Error deleting event")
    }
  }

  // Formatting helper for standard YYYY-MM-DD
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "Unknown Date"
    try {
      const d = new Date(dateStr)
      return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })
    } catch {
      return dateStr
    }
  }

  // Short date for card badge
  const formatShortDate = (dateStr: string) => {
    if (!dateStr) return ""
    try {
      const d = new Date(dateStr)
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    } catch {
      return dateStr
    }
  }

  // Days until event
  const daysUntil = (dateStr: string) => {
    const now = new Date()
    now.setHours(0, 0, 0, 0)
    const eventDate = new Date(dateStr)
    eventDate.setHours(0, 0, 0, 0)
    const diff = Math.round((eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    if (diff === 0) return "Today"
    if (diff === 1) return "Tomorrow"
    return `In ${diff} days`
  }

  const upcomingEventsList = events
    .filter(e => new Date(e.date) >= new Date(new Date().setHours(0,0,0,0)))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  return (
    <div>
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="geo-accent" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">Upcoming Events</h2>
        </div>
        <Link href="/calendar" className="text-sm font-semibold text-[#1366E6] hover:underline flex items-center gap-1">
          View Calendar <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {upcomingEventsList.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow border border-[#E2E8F0] dark:border-[#334155] p-12 text-center">
          <Calendar className="h-12 w-12 text-[#94A3B8] mx-auto mb-3" />
          <p className="text-[#475569] dark:text-[#94A3B8]">No upcoming events found.</p>
          <Link href="/add-event">
            <button className="mt-4 bg-[#1366E6] hover:bg-[#1059CC] text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition">
              Create Event
            </button>
          </Link>
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
          {upcomingEventsList.slice(0, 5).map((event, i) => (
            <div
              key={event.id}
              className="min-w-[260px] sm:min-w-[280px] snap-start flex-shrink-0 group cursor-pointer"
              onClick={() => handleEventClick(event)}
            >
              <div className="relative rounded-2xl overflow-hidden h-[340px] shadow-lg group-hover:shadow-xl transition-shadow">
                {/* Background Image */}
                <img
                  src={eventCardImages[i % eventCardImages.length]}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
                  <span className={`${badgeColors[i % badgeColors.length]} text-white text-xs font-bold px-2.5 py-1 rounded-full`}>
                    {daysUntil(event.date)}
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
                    <p className="text-white/70 text-xs truncate">{event.location || "No location"}</p>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-white/80" />
                      <span className="text-white font-semibold text-sm">
                        {formatShortDate(event.date)} • {event.start_time?.substring(0, 5) || "TBD"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-white text-sm font-semibold">New</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reused Event Modal from Calendar Page */}
      {selectedEvent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm"
             onClick={() => setSelectedEvent(null)}>
          <div className="bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-lg shadow-xl w-full max-w-md mx-4 overflow-hidden animate-in fade-in zoom-in duration-200"
               onClick={e => e.stopPropagation()}>
             {/* Modal Header */}
             <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900">
               <div className="flex items-center gap-2">
                 <div className={cn("w-3 h-3 rounded-full shadow-sm", selectedEvent.color?.replace('bg-', 'bg-').replace('text-', 'bg-') || 'bg-blue-500')} />
                 <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Event Details</span>
               </div>
               <div className="flex items-center gap-1">
                 <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-gray-500 hover:text-gray-900 dark:hover:text-gray-100" onClick={() => setSelectedEvent(null)}>
                   <X className="w-4 h-4" />
                 </Button>
               </div>
             </div>
             {/* Modal Body */}
             <div className="p-6 space-y-4">
               <div>
                 <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">{selectedEvent.title}</h2>
               </div>
               <div className="space-y-3 pt-2">
                 <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                   <Clock className="w-5 h-5 mt-0.5 text-gray-400" />
                   <div>
                     <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                       {formatDate(selectedEvent.date)}
                     </p>
                     <p className="text-sm">
                       {selectedEvent.start_time?.substring(0, 5) || "Time TBD"}
                     </p>
                   </div>
                 </div>
                 {selectedEvent.location && (
                   <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                     <MapPin className="w-5 h-5 mt-0.5 text-gray-400" />
                     <p className="text-sm">{selectedEvent.location}</p>
                   </div>
                 )}
                 {selectedEvent.description && (
                   <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                     <AlignLeft className="w-5 h-5 mt-0.5 text-gray-400" />
                     <p className="text-sm">{selectedEvent.description}</p>
                   </div>
                 )}
                 <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                     <User className="w-5 h-5 mt-0.5 text-gray-400" />
                     <p className="text-sm">Alex Gichau</p>
                 </div>
               </div>
             </div>
             {/* Modal Footer */}
             <div className="px-6 py-4 bg-gray-50 dark:bg-slate-800/50 border-t border-gray-100 dark:border-slate-800 flex justify-between gap-2">
               <div className="flex gap-2">
                 <a href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(selectedEvent.title || 'Event')}&dates=${new Date(`${selectedEvent.date}T${selectedEvent.start_time}`).toISOString().replace(/[-:]/g, "").split('.')[0] + 'Z'}/${new Date(`${selectedEvent.date}T${selectedEvent.end_time}`).toISOString().replace(/[-:]/g, "").split('.')[0] + 'Z'}&details=${encodeURIComponent(selectedEvent.description || '')}&location=${encodeURIComponent(selectedEvent.location || '')}`} target="_blank" rel="noreferrer">
                   <Button variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-100 dark:bg-slate-800 dark:border-slate-700 dark:text-gray-300 dark:hover:bg-slate-700">
                     <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                     </svg>
                     Google 
                   </Button>
                 </a>
                 <a href={`/api/calendar/${selectedEvent.id}`} download>
                   <Button variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-100 dark:bg-slate-800 dark:border-slate-700 dark:text-gray-300 dark:hover:bg-slate-700">
                     <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.253 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.15 2.95.89 3.67 2.22-3.14 1.76-2.58 5.86.34 7.06-.72 1.48-1.52 2.76-2.66 3.73zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.45-2.08 4.39-3.74 4.25z"/></svg>
                     Apple 
                   </Button>
                 </a>
               </div>
               
               <div className="flex gap-2">
                 <Button variant="destructive" onClick={() => handleDelete(selectedEvent.id)}>Delete</Button>
                 <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                   <Link href={`/edit-event/${selectedEvent.id}`}>Edit Event</Link>
                 </Button>
               </div>
             </div>
          </div>
        </div>
      )}
    </div>
  )
}
