import { getClients } from "@/app/actions/clients"
import ClientListClient from "./ClientListClient"

export default async function ClientsPage() {
  const clients = await getClients() || []
  
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <div className="geo-accent" />
          <h1 className="text-2xl font-bold text-[#0F172A] dark:text-white">Client Management</h1>
          <p className="text-[#475569] dark:text-[#94A3B8]">Track and manage event attendees, organizers, and VIPs</p>
        </div>
      </div>
      
      <ClientListClient initialClients={clients} />
    </main>
  )
}
