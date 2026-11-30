import { getEvents } from '@/app/actions/events';
import { getClients } from '@/app/actions/clients';
import { getRooms } from '@/app/actions/rooms';
import Link from 'next/link';
import { demoEvents } from '@/data/demoEvents';
import EventDirectoryClient from './EventDirectoryClient';
import LandingHero from './LandingHero';

export const dynamic = 'force-dynamic';

export default async function PublicEventsPage() {
  let events: any[] = [];
  let clients: any[] = [];
  let rooms: any[] = [];
  try { events = await getEvents() || []; } catch { events = []; }
  try { clients = await getClients() || []; } catch { clients = []; }
  try { rooms = await getRooms() || []; } catch { rooms = []; }

  let displayEvents = events.length > 0 ? events : demoEvents;
  displayEvents = displayEvents.map((e: any) => {
    if (e.room_id && !e.rooms) {
      const room = rooms.find((r: any) => String(r.id) === String(e.room_id));
      if (room) e.rooms = room;
    }
    return e;
  });
  const allEvents = [...displayEvents].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <main className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      {/* Hero Section */}
      <LandingHero />

      {/* Event Directory Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mb-8">
          <div className="geo-accent" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">Event Directory</h2>
          <p className="text-[#475569] dark:text-[#94A3B8] mt-1">Browse and manage all upcoming and past events</p>
        </div>
        <EventDirectoryClient events={allEvents} clients={clients} rooms={rooms} />
      </div>
    </main>
  );
}
