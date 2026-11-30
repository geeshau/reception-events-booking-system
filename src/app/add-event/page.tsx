import { getClients } from "@/app/actions/clients"
import { getRooms } from "@/app/actions/rooms"
import AddEventForm from "./AddEventForm"

export default async function AddEventPage() {
  const clients = await getClients() || []
  const rooms = await getRooms() || []

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl shadow-lg p-8">
        <div className="geo-accent" />
        <h1 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-2">Schedule New Event</h1>
        <p className="text-[#475569] dark:text-[#94A3B8] mb-8">
          The system will automatically prevent room double-bookings in real-time.
        </p>
        
        <AddEventForm clients={clients} rooms={rooms} />
      </div>
    </main>
  )
}
