'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PageShell, { PageTitle } from '@/components/PageShell';
import { Alert, EmptyState, Spinner, Tag } from '@/components/ui';
import { api, asArray, imageUrl } from '@/lib/api';

type EventItem = {
  _id: string;
  title: string;
  description: string;
  date: string;
  venue: string;
  category: string;
  banner?: string;
};

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date to be announced'
    : date.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api<EventItem[]>('/api/events')
      .then((data) => setEvents(asArray<EventItem>(data)))
      .catch((requestError: Error) => {
        setError(requestError.message || 'Could not load events.');
        setEvents([]);
      });
  }, []);

  const upcoming = asArray<EventItem>(events)
    .filter((event) => {
      const eventDate = new Date(event.date).getTime();
      return Number.isNaN(eventDate) || eventDate >= Date.now() - 86400000;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <PageShell>
      <PageTitle eyebrow="Gather Under The Stars" title="Upcoming Events" />

      <p className="max-w-2xl mx-auto -mt-7 mb-12 text-center text-sm sm:text-base" style={{ color: 'rgba(226,232,240,0.64)' }}>
        Join the AstroNITR community for observations, workshops, talks, and explorations of the cosmos.
      </p>

      {events === null ? (
        <Spinner label="Loading events" />
      ) : error ? (
        <div className="max-w-3xl mx-auto">
          <Alert kind="error">{error}</Alert>
        </div>
      ) : upcoming.length === 0 ? (
        <div className="max-w-3xl mx-auto">
          <EmptyState message="No upcoming events yet — stay tuned" />
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcoming.map((event) => (
            <Link
              key={event._id}
              href={`/events/${event._id}`}
              className="lp-content-card group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{
                background: 'rgba(13,17,38,0.55)',
                border: '1px solid rgba(159,184,224,0.15)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="relative h-48 overflow-hidden">
                {event.banner ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageUrl(event.banner)}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center text-5xl"
                    style={{ background: 'radial-gradient(circle at 50% 40%, rgba(101,217,255,0.2), rgba(8,14,28,0.8) 68%)' }}
                    aria-hidden="true"
                  >
                    ✦
                  </div>
                )}
                <div className="absolute top-4 left-4"><Tag>{event.category || 'Event'}</Tag></div>
              </div>
              <div className="p-6">
                <h2 className="font-display text-xl font-bold mb-3 transition-colors group-hover:text-[#65d9ff]" style={{ color: '#f0f4ff' }}>
                  {event.title}
                </h2>
                <p className="text-sm mb-2" style={{ color: '#b9edff' }}>{formatDate(event.date)}</p>
                <p className="text-sm mb-4" style={{ color: 'rgba(226,232,240,0.55)' }}>{event.venue}</p>
                <p className="text-sm line-clamp-3" style={{ color: 'rgba(226,232,240,0.68)' }}>
                  {event.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}
