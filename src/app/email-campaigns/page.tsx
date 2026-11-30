import { getClients } from "@/app/actions/clients"
import EmailCampaignsClient from "./EmailCampaignsClient"

export const dynamic = 'force-dynamic'

export default async function EmailCampaignsPage() {
  const clients = await getClients() || []

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      <div className="mb-8">
        <div className="geo-accent" />
        <h1 className="text-2xl font-bold text-[#0F172A] dark:text-white">Email Campaigns</h1>
        <p className="text-[#475569] dark:text-[#94A3B8]">Compose and send promotional emails to clients</p>
      </div>

      <EmailCampaignsClient clients={clients} />
    </main>
  )
}
