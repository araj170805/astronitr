'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { Alert, EmptyState, Spinner, Tag, neonButton } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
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

type Registration = {
  event?: string | { _id: string };
};

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date to be announced'
    : date.toLocaleString(undefined, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      });
}

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [registered, setRegistered] = useState(false);
  const [checkingRegistration, setCheckingRegistration] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [registrationError, setRegistrationError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError('');

    api<EventItem>(`/api/events/${id}`)
      .then((data) => {
        if (active) setEvent(data && typeof data === 'object' && data._id ? data : null);
      })
      .catch((requestError: Error) => {
        if (active) {
          setEvent(null);
          setLoadError(requestError.message || 'Could not load this event.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    let active = true;
    if (authLoading) return;

    setRegistrationError('');
    if (!user) {
      setRegistered(false);
      setCheckingRegistration(false);
      return () => {
        active = false;
      };
    }

    setCheckingRegistration(true);
    api<Registration[]>('/api/registrations/me')
      .then((data) => {
        const isRegistered = asArray<Registration>(data).some((registration) => {
          const registeredEventId = typeof registration.event === 'string'
            ? registration.event
            : registration.event?._id;
          return registeredEventId === id;
        });
        if (active) setRegistered(isRegistered);
      })
      .catch((requestError: Error) => {
        if (active) {
          setRegistered(false);
          setRegistrationError(requestError.message || 'Could not check your event registration.');
        }
      })
      .finally(() => {
        if (active) setCheckingRegistration(false);
      });

    return () => {
      active = false;
    };
  }, [id, user, authLoading]);

  const register = async () => {
    setRegistering(true);
    setRegistrationError('');
    try {
      await api('/api/registrations', { method: 'POST', body: { eventId: id } });
      setRegistered(true);
    } catch (requestError) {
      setRegistrationError(requestError instanceof Error ? requestError.message : 'Could not register for this event.');
    } finally {
      setRegistering(false);
    }
  };

  if (loading) return <PageShell><Spinner label="Loading event" /></PageShell>;

  if (!event) {
    return (
      <PageShell>
        <div className="max-w-2xl mx-auto">
          {loadError ? (
            <Alert kind="error">{loadError}</Alert>
          ) : (
            <EmptyState message="This event could not be found" />
          )}
          <div className="text-center mt-8">
            <Link href="/events" className="text-sm font-medium hover:text-[#65d9ff]" style={{ color: '#b9edff' }}>
              ← Back to all events
            </Link>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <article className="max-w-4xl mx-auto">
        <Link href="/events" className="inline-flex mb-7 text-sm transition-colors hover:text-[#65d9ff]" style={{ color: '#b9edff' }}>
          ← All events
        </Link>

        {event.banner ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl(event.banner)}
            alt={event.title}
            className="w-full h-56 sm:h-96 object-cover rounded-2xl mb-8"
            style={{ border: '1px solid rgba(159,184,224,0.16)' }}
          />
        ) : (
          <div
            className="w-full h-48 sm:h-64 rounded-2xl mb-8 flex items-center justify-center text-6xl"
            style={{
              border: '1px solid rgba(159,184,224,0.16)',
              background: 'radial-gradient(circle at 50% 40%, rgba(101,217,255,0.2), rgba(8,14,28,0.8) 68%)',
            }}
            aria-hidden="true"
          >
            ✦
          </div>
        )}

        <div className="mb-4"><Tag>{event.category || 'Event'}</Tag></div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold mb-6" style={{ color: '#f0f4ff' }}>
          {event.title}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="rounded-xl p-5" style={{ background: 'rgba(13,17,38,0.55)', border: '1px solid rgba(159,184,224,0.15)' }}>
            <p className="text-xs tracking-[0.16em] uppercase mb-2" style={{ color: '#9aa8c3' }}>When</p>
            <p className="text-sm" style={{ color: '#b9edff' }}>{formatDate(event.date)}</p>
          </div>
          <div className="rounded-xl p-5" style={{ background: 'rgba(13,17,38,0.55)', border: '1px solid rgba(159,184,224,0.15)' }}>
            <p className="text-xs tracking-[0.16em] uppercase mb-2" style={{ color: '#9aa8c3' }}>Where</p>
            <p className="text-sm" style={{ color: '#b9edff' }}>{event.venue}</p>
          </div>
        </div>

        <div className="rounded-2xl p-6 sm:p-8 mb-8" style={{ background: 'rgba(13,17,38,0.55)', border: '1px solid rgba(159,184,224,0.15)' }}>
          <h2 className="font-display text-2xl font-semibold mb-4" style={{ color: '#f0f4ff' }}>About this event</h2>
          <p className="text-sm sm:text-base leading-7 whitespace-pre-line" style={{ color: 'rgba(226,232,240,0.72)' }}>
            {event.description}
          </p>
        </div>

        <div className="max-w-xl mx-auto text-center">
          {registrationError && <div className="mb-4 text-left"><Alert kind="error">{registrationError}</Alert></div>}
          {registered ? (
            <Alert kind="success">You’re registered for this event.</Alert>
          ) : authLoading || checkingRegistration ? (
            <Spinner label="Checking your registration" />
          ) : user ? (
            <button
              type="button"
              onClick={register}
              disabled={registering}
              className="rounded-full px-8 py-3 text-sm transition-all hover:scale-[1.02] disabled:opacity-60"
              style={neonButton(true)}
            >
              {registering ? 'Registering…' : 'Register for this event'}
            </button>
          ) : (
            <Link
              href="/login"
              className="inline-block rounded-full px-8 py-3 text-sm transition-all hover:scale-[1.02]"
              style={neonButton(true)}
            >
              Log in to register
            </Link>
          )}
        </div>
      </article>
    </PageShell>
  );
}
