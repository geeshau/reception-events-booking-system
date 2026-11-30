"use client"

import { useState, useEffect, useRef } from "react"
import { X, CalendarDays, Clock, MapPin, Users, Building2, FileText, DollarSign, Image, Loader2, CheckCircle2 } from "lucide-react"
import { addEvent } from "@/app/actions/events"
import { getClients } from "@/app/actions/clients"
import { getRooms } from "@/app/actions/rooms"

interface ReserveSpaceModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ReserveSpaceModal({ isOpen, onClose }: ReserveSpaceModalProps) {
  const [clients, setClients] = useState<any[]>([])
  const [rooms, setRooms] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorText, setErrorText] = useState("")
  const [success, setSuccess] = useState(false)
  const [roomId, setRoomId] = useState("none")
  const [expectedPeople, setExpectedPeople] = useState(50)
  const backdropRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // Fetch data when modal opens
  useEffect(() => {
    if (isOpen) {
      setLoading(true)
      setSuccess(false)
      setErrorText("")
      Promise.all([getClients(), getRooms()])
        .then(([c, r]) => {
          setClients(c || [])
          setRooms(r || [])
        })
        .catch(() => {
          setClients([])
          setRooms([])
        })
        .finally(() => setLoading(false))
    }
  }, [isOpen])

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  // ESC to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (isOpen) window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [isOpen, onClose])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorText("")

    try {
      const formData = new FormData(e.currentTarget)
      await addEvent(formData)
      setSuccess(true)
      setTimeout(() => {
        onClose()
        setSuccess(false)
        setRoomId("none")
        setExpectedPeople(50)
        formRef.current?.reset()
      }, 1500)
    } catch (error: any) {
      console.error(error)
      setErrorText(error.message || "Failed to schedule event.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === backdropRef.current) onClose()
  }

  const selectedRoom = rooms.find((r) => String(r.id) === String(roomId))

  if (!isOpen) return null

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[200] flex items-start justify-center bg-black/50 backdrop-blur-sm overflow-y-auto py-8 px-4 animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] rounded-2xl shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#0F172A] rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#EFF6FF] dark:bg-[#1E293B] rounded-lg">
              <CalendarDays className="h-5 w-5 text-[#1366E6]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">Reserve Space</h2>
              <p className="text-xs text-[#94A3B8]">Schedule a new event booking</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#94A3B8] hover:text-[#475569] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-[#94A3B8]">
              <Loader2 className="h-8 w-8 animate-spin mb-3" />
              <p className="text-sm">Loading rooms & clients...</p>
            </div>
          ) : success ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
                <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">Event Booked!</h3>
              <p className="text-sm text-[#94A3B8] mt-1">Your space has been reserved successfully.</p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              {errorText && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-lg text-sm flex items-start gap-2">
                  <X className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  {errorText}
                </div>
              )}

              {/* Event Name */}
              <div>
                <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-[#94A3B8]" />
                  Event Name
                </label>
                <input
                  name="eventName"
                  type="text"
                  required
                  placeholder="e.g. Annual Tech Summit 2026"
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition"
                />
              </div>

              {/* Client + Room */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#94A3B8]" />
                    Client / Organizer
                  </label>
                  <select
                    name="client_id"
                    required
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition"
                  >
                    <option value="none">Select client...</option>
                    {clients.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.first_name} {c.last_name} {c.company_name ? `(${c.company_name})` : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-[#94A3B8]" />
                    Room / Space
                  </label>
                  <select
                    name="room_id"
                    required
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition"
                  >
                    <option value="none">Select room...</option>
                    {rooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} (Cap: {r.capacity})
                      </option>
                    ))}
                  </select>
                  {selectedRoom && (
                    <p className="mt-1 text-[11px] font-medium text-[#1366E6] dark:text-blue-400">
                      Charge: {selectedRoom.min_price?.toLocaleString()} – {selectedRoom.max_price?.toLocaleString()} KSh
                    </p>
                  )}
                </div>
              </div>

              {/* Date + Time */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#94A3B8]" />
                    Start Date
                  </label>
                  <input
                    name="date"
                    type="date"
                    required
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#94A3B8]" />
                    End Date
                  </label>
                  <input
                    name="end_date"
                    type="date"
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#94A3B8]" />
                    Start Time
                  </label>
                  <input
                    name="start_time"
                    type="time"
                    required
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#94A3B8]" />
                    End Time
                  </label>
                  <input
                    name="end_time"
                    type="time"
                    required
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition"
                  />
                </div>
              </div>

              {/* Cost + People */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                    <DollarSign className="h-3.5 w-3.5 text-[#94A3B8]" />
                    Event Charge (KSh)
                  </label>
                  <input
                    name="total_cost"
                    type="number"
                    placeholder="Amount in KSh"
                    defaultValue={selectedRoom?.min_price || ""}
                    key={roomId}
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#94A3B8]" />
                    Expected People ({expectedPeople})
                  </label>
                  <input
                    name="expected_people"
                    type="range"
                    min={1}
                    max={1000}
                    value={expectedPeople}
                    onChange={(e) => setExpectedPeople(parseInt(e.target.value))}
                    className="w-full h-10 accent-[#1366E6] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#94A3B8] -mt-1">
                    <span>1</span>
                    <span>1,000</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-[#94A3B8]" />
                  Description & Notes
                </label>
                <textarea
                  name="description"
                  rows={2}
                  placeholder="Brief event description..."
                  className="w-full rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 py-2 text-sm text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition resize-none"
                />
              </div>

              {/* Poster URL */}
              <div>
                <label className="text-sm font-medium text-[#0F172A] dark:text-white mb-1.5 flex items-center gap-1.5">
                  <Image className="h-3.5 w-3.5 text-[#94A3B8]" />
                  Poster / Leaflet URL
                </label>
                <input
                  name="poster_url"
                  type="url"
                  placeholder="https://example.com/poster.jpg"
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3 text-sm text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1366E6]/30 focus:border-[#1366E6] transition"
                />
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#1366E6] hover:bg-[#1059CC] shadow-md transition disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Booking...
                    </>
                  ) : (
                    <>
                      <CalendarDays className="h-4 w-4" />
                      Reserve Space
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
