import Link from 'next/link';
import { Plus, Calendar, CheckCircle, DollarSign, Users, ChevronRight, Edit2, ExternalLink, TrendingUp } from 'react-feather';
import { getEvents } from '@/app/actions/events';
import { getClients } from '@/app/actions/clients';
import { getRooms } from '@/app/actions/rooms';
import { demoEvents } from '@/data/demoEvents';
import EventsThisMonth from './EventsThisMonth';
import EventsTable from './EventsTable';
import DashboardCharts from './DashboardCharts';
import moment from 'moment';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let events: any[] = [];
  let clients: any[] = [];
  let rooms: any[] = [];
  try {
    events = await getEvents() || [];
  } catch (err) {
    console.error("Failed to fetch events for dashboard", err);
    events = [];
  }
  try {
    clients = await getClients() || [];
  } catch (err) {
    clients = [];
  }
  try {
    rooms = await getRooms() || [];
  } catch (err) {
    rooms = [];
  }
  if (events.length === 0) events = demoEvents as any;
  
  // Attach rooms to events
  events = events.map((e: any) => {
    if (e.room_id && !e.rooms) {
      const room = rooms.find((r: any) => String(r.id) === String(e.room_id))
      if (room) e.rooms = room
    }
    return e
  })

  const formattedCalendarEvents = events.map((evt: any) => {
    const [year, month, day] = (evt.date || '').split('-').map((n: string) => parseInt(n))
    const [startHours, startMinutes] = (evt.start_time || '00:00').split(':').map((n: string) => parseInt(n))
    const [endHours, endMinutes] = (evt.end_time || '00:00').split(':').map((n: string) => parseInt(n))
    if (isNaN(year)) return null
    return {
      id: evt.id,
      title: evt.title,
      start: new Date(year, (month || 1) - 1, day || 1, startHours || 0, startMinutes || 0),
      end: new Date(year, (month || 1) - 1, day || 1, endHours || 0, endMinutes || 0),
      color: evt.color || 'bg-[#00a650]',
      description: evt.description,
      location: evt.rooms?.name || evt.location || 'Location TBD',
      total_cost: evt.total_cost,
      payment_status: evt.payment_status,
    }
  }).filter(Boolean)

  const stats = [
    { label: 'Total Revenue', value: `KSh ${events.reduce((acc, curr) => acc + (Number(curr.total_cost) || 0), 0).toLocaleString()}`, icon: DollarSign, color: 'bg-[#1366E6]' },
    { label: 'Upcoming Events', value: events.filter(e => e.date && new Date(e.date) >= new Date(new Date().setHours(0,0,0,0))).length.toString(), icon: Calendar, color: 'bg-[#F97316]' },
    { label: 'Paid Revenue', value: `KSh ${events.filter(e => e.payment_status === 'paid').reduce((acc, curr) => acc + (Number(curr.total_cost) || 0), 0).toLocaleString()}`, icon: CheckCircle, color: 'bg-[#10B981]' },
    { label: 'Pending Payment', value: `KSh ${events.filter(e => e.payment_status !== 'paid').reduce((acc, curr) => acc + (Number(curr.total_cost) || 0), 0).toLocaleString()}`, icon: ExternalLink, color: 'bg-[#EF4444]' },
  ];

  const sortedEvents = [...events].sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())

  // Revenue trend data (last 6 months)
  const revenueTrendData = (() => {
    const months: any[] = []
    for (let i = 5; i >= 0; i--) {
      const d = moment().subtract(i, 'months')
      const monthKey = d.format('YYYY-MM')
      const monthLabel = d.format('MMM')
      const monthRevenue = events
        .filter(e => e.date && moment(e.date).format('YYYY-MM') === monthKey)
        .reduce((acc, curr) => acc + (Number(curr.total_cost) || 0), 0)
      months.push({ name: monthLabel, revenue: monthRevenue })
    }
    return months
  })()

  // Top 5 clients
  const clientRevenue: Record<string, number> = {}
  events.forEach(e => {
    if (e.client_id) {
      clientRevenue[e.client_id] = (clientRevenue[e.client_id] || 0) + (Number(e.total_cost) || 0)
    }
  })
  const topClients = Object.entries(clientRevenue)
    .map(([id, revenue]) => {
      const client = clients.find(c => String(c.id) === String(id))
      const name = client 
        ? `${client.first_name || ''} ${client.last_name || ''}`.trim() || client.company_name || 'Unknown'
        : 'Unknown'
      return { id, name, revenue }
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-3 sm:gap-4">
        <div>
          <div className="geo-accent" />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">Dashboard</h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] mt-1">Overview of events, revenue and schedule</p>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
          <Link href="/calendar" className="flex-1 sm:flex-initial">
            <button className="w-full sm:w-auto flex items-center justify-center px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#475569] dark:text-[#94A3B8] bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#334155] transition">
              <Calendar className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Full Calendar
            </button>
          </Link>
          <Link href="/add-event" className="flex-1 sm:flex-initial">
            <button className="w-full sm:w-auto flex items-center justify-center bg-[#1366E6] hover:bg-[#1059CC] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg transition font-semibold text-xs sm:text-sm shadow-md">
              <Plus className="mr-1.5 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              Add Event
            </button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] p-4 sm:p-5 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] line-clamp-1">{stat.label}</p>
              <div className={`p-1.5 rounded-lg ${stat.color} bg-opacity-10`}>
                <stat.icon className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
            </div>
            <p className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white break-words">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Events This Month */}
      <EventsThisMonth events={events} clients={clients} rooms={rooms} />

      {/* Charts and Top Clients */}
      <DashboardCharts revenueTrendData={revenueTrendData} topClients={topClients} />

      {/* Events List Below Statistics */}
      <EventsTable events={events} clients={clients} rooms={rooms} />
    </main>
  );
}