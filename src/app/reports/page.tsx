import { getEvents } from '@/app/actions/events';
import ReportsClient from './ReportsClient';

export default async function ReportsPage() {
  const events = await getEvents() || [];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      <div className="mb-8">
        <div className="geo-accent" />
        <h1 className="text-2xl font-bold text-[#0F172A] dark:text-white">Event Performance Reports</h1>
        <p className="text-[#475569] dark:text-[#94A3B8]">Real-time metrics securely compiled directly from your database.</p>
      </div>

      <ReportsClient events={events} />
    </main>
  );
}