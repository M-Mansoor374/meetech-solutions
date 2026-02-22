'use client';

import { useState, useEffect, useMemo } from 'react';
import { FiCalendar, FiClock, FiFileText, FiMessageSquare, FiCheckCircle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';

const TIME_SLOTS = [
  { value: 'MORNING', label: 'Morning', sublabel: '9 AM – 12 PM' },
  { value: 'AFTERNOON', label: 'Afternoon', sublabel: '12 PM – 5 PM' },
  { value: 'EVENING', label: 'Evening', sublabel: '5 PM – 9 PM' },
] as const;

type TimeSlot = (typeof TIME_SLOTS)[number]['value'];

interface MeetingRequestRow {
  id: string;
  preferredDate: string;
  preferredTimeSlot: string;
  topic: string;
  notes: string | null;
  status: string;
  createdAt: string;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatSlot(slot: string) {
  const found = TIME_SLOTS.find((s) => s.value === slot);
  return found ? `${found.label} (${found.sublabel})` : slot;
}

function getMonthYear(d: Date) {
  return { year: d.getFullYear(), month: d.getMonth() };
}

function toYYYYMMDD(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function BookMeetingPage() {
  const { success: toastSuccess, error: toastError } = useToast();
  const [calendarMonth, setCalendarMonth] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState('');
  const [slotsAvailability, setSlotsAvailability] = useState<Record<string, boolean> | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [preferredTimeSlot, setPreferredTimeSlot] = useState<TimeSlot | ''>('');
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [requests, setRequests] = useState<MeetingRequestRow[]>([]);
  const [loadingRequests, setLoadingRequests] = useState(true);

  const tomorrow = useMemo(() => {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);

  const calendarDays = useMemo(() => {
    const { year, month } = getMonthYear(calendarMonth);
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const startPad = first.getDay();
    const endPad = 6 - last.getDay();
    const days: (Date | null)[] = [];
    for (let i = 0; i < startPad; i++) days.push(null);
    for (let d = 1; d <= last.getDate(); d++) days.push(new Date(year, month, d));
    for (let i = 0; i < endPad; i++) days.push(null);
    return days;
  }, [calendarMonth]);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await fetch('/api/meeting-requests');
        if (res.ok) {
          const data = await res.json();
          setRequests(data);
        }
      } catch {
        // ignore
      } finally {
        setLoadingRequests(false);
      }
    };
    fetchRequests();
  }, []);

  useEffect(() => {
    if (!selectedDate) {
      setSlotsAvailability(null);
      setPreferredTimeSlot('');
      return;
    }
    let cancelled = false;
    setLoadingSlots(true);
    setSlotsAvailability(null);
    setPreferredTimeSlot('');
    fetch(`/api/meeting-requests/availability?date=${selectedDate}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.slots) setSlotsAvailability(data.slots);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingSlots(false);
      });
    return () => { cancelled = true; };
  }, [selectedDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!selectedDate) {
      setFormError('Please select a date from the calendar');
      return;
    }
    if (!preferredTimeSlot) {
      setFormError('Please select an available time slot');
      return;
    }
    if (!topic.trim()) {
      setFormError('Please enter a meeting topic');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/meeting-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          preferredDate: new Date(selectedDate + 'T12:00:00.000Z').toISOString(),
          preferredTimeSlot,
          topic: topic.trim(),
          notes: notes.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toastSuccess('Meeting request submitted. Your project manager will confirm the slot.');
        setSelectedDate('');
        setPreferredTimeSlot('');
        setTopic('');
        setNotes('');
        setSlotsAvailability(null);
        setRequests((prev) => [data, ...prev]);
      } else {
        setFormError(data.error || 'Failed to submit request');
      }
    } catch {
      toastError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);

  const isDateSelectable = (d: Date) => d >= tomorrow;
  const isDateSelected = (d: Date) => selectedDate === toYYYYMMDD(d);
  const isToday = (d: Date) => toYYYYMMDD(d) === toYYYYMMDD(today);

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-accent-muted flex items-center justify-center">
          <FiCalendar className="w-7 h-7 text-accent" aria-hidden />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight mb-1.5">
            Book Your Meeting
          </h1>
          <p className="text-text-muted text-sm sm:text-base max-w-xl">
            Request a meeting with your project manager. Choose your preferred date and time slot.
          </p>
        </div>
      </div>

      {/* Form card */}
      <Card variant="elevated" padding="lg" className="rounded-2xl shadow-lg border-border-default/80">
        <form onSubmit={handleSubmit} className="space-y-6">
          {formError && (
            <div className="p-4 rounded-xl border border-red-200 bg-red-50 dark:border-red-500/30 dark:bg-red-500/10 text-sm text-red-700 dark:text-red-300">
              {formError}
            </div>
          )}

          {/* Calendar scheduling */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-text-primary">
                Select date <span className="text-red-500">*</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1))}
                  className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-subtle transition-colors"
                  aria-label="Previous month"
                >
                  <FiChevronLeft className="w-4 h-4" />
                </button>
                <span className="min-w-[150px] text-center text-sm font-semibold text-text-primary">
                  {calendarMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                </span>
                <button
                  type="button"
                  onClick={() => setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1))}
                  className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-subtle transition-colors"
                  aria-label="Next month"
                >
                  <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="rounded-xl border border-border-default overflow-hidden">
              <div className="grid grid-cols-7 bg-bg-subtle/60">
                {WEEKDAY_LABELS.map((label) => (
                  <div
                    key={label}
                    className="py-2 text-center text-[11px] font-semibold text-text-muted tracking-wide uppercase"
                  >
                    {label}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-px bg-border-default/40">
                {calendarDays.map((day, i) => {
                  if (!day) {
                    return <div key={`empty-${i}`} className="aspect-square bg-bg-card" />;
                  }
                  const selectable = isDateSelectable(day);
                  const selected = isDateSelected(day);
                  const todayMark = isToday(day);
                  return (
                    <button
                      key={toYYYYMMDD(day)}
                      type="button"
                      disabled={!selectable || isSubmitting}
                      onClick={() => selectable && setSelectedDate(toYYYYMMDD(day))}
                      className={`aspect-square flex items-center justify-center text-sm font-medium transition-all bg-bg-card ${
                        selected
                          ? 'bg-accent text-text-inverse shadow-inner'
                          : selectable
                            ? 'text-text-primary hover:bg-accent-muted hover:text-accent'
                            : 'text-text-disabled cursor-not-allowed opacity-40'
                      }`}
                    >
                      <span className={`w-8 h-8 flex items-center justify-center rounded-full ${
                        selected
                          ? 'bg-accent text-text-inverse shadow-md'
                          : todayMark
                            ? 'ring-2 ring-accent/40 font-bold'
                            : ''
                      }`}>
                        {day.getDate()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Available time slots for selected date */}
            {selectedDate && (
              <div className="pt-2 border-t border-border-default">
                <span className="mb-2 block text-sm font-semibold text-text-primary">
                  Available time slots <span className="text-red-500">*</span>
                </span>
                {loadingSlots ? (
                  <p className="text-sm text-text-muted py-4">Loading availability...</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const available = slotsAvailability?.[slot.value] ?? false;
                      const isSelected = preferredTimeSlot === slot.value;
                      return (
                        <button
                          key={slot.value}
                          type="button"
                          disabled={!available || isSubmitting}
                          onClick={() => available && setPreferredTimeSlot(slot.value)}
                          className={`relative flex flex-col items-center rounded-xl border-2 px-3 py-3.5 text-center transition-all duration-200 ${
                            !available
                              ? 'border-border-default bg-bg-subtle text-text-disabled cursor-not-allowed opacity-70'
                              : isSelected
                                ? 'border-accent bg-accent-muted text-accent shadow-sm'
                                : 'border-border-default bg-bg-surface text-text-body hover:border-border-strong hover:bg-bg-subtle'
                          }`}
                        >
                          {isSelected && (
                            <FiCheckCircle className="absolute top-2 right-2 w-4 h-4 text-accent" aria-hidden />
                          )}
                          <FiClock className="w-5 h-5 mb-1.5 text-current opacity-80" aria-hidden />
                          <span className="text-xs font-semibold">{slot.label}</span>
                          <span className="text-[10px] opacity-80 mt-0.5">
                            {available ? slot.sublabel : 'Unavailable'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          <hr className="border-border-default" aria-hidden />

          {/* Topic & notes */}
          <div className="space-y-5">
            <Input
              id="topic"
              type="text"
              label="Meeting topic"
              isRequired
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Project review, design feedback"
              disabled={isSubmitting}
              leftIcon={<FiFileText className="h-5 w-5" />}
              className="rounded-xl py-3.5"
            />
            <div>
              <label
                htmlFor="notes"
                className="mb-2 block text-sm font-semibold text-text-primary"
              >
                Additional notes
              </label>
              <div className="relative">
                <FiMessageSquare className="absolute left-3.5 top-3.5 w-5 h-5 text-text-muted pointer-events-none" />
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific points you want to cover..."
                  rows={3}
                  className="w-full rounded-xl border border-border-default bg-bg-surface pl-11 pr-4 py-3.5 text-sm text-text-primary placeholder:text-text-disabled focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-colors disabled:opacity-50 resize-none"
                  disabled={isSubmitting}
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              size="lg"
              isLoading={isSubmitting}
              disabled={isSubmitting}
              leftIcon={<FiCalendar className="w-5 h-5" />}
              className="w-full sm:w-auto min-w-[200px] shadow-md hover:shadow-lg transition-shadow"
            >
              {isSubmitting ? 'Submitting...' : 'Submit meeting request'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Past requests */}
      {requests.length > 0 && (
        <Card variant="default" padding="lg" className="rounded-2xl">
          <h2 className="text-base font-semibold text-text-primary tracking-tight mb-1">
            Your meeting requests
          </h2>
          <p className="text-sm text-text-muted mb-5">Status and history of your requests</p>
          {loadingRequests ? (
            <p className="text-sm text-text-muted">Loading...</p>
          ) : (
            <ul className="space-y-3">
              {requests.map((req) => (
                <li
                  key={req.id}
                  className="flex flex-wrap items-start gap-3 p-4 rounded-xl border border-border-default bg-bg-subtle/50 hover:border-border-strong/50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-text-primary">{req.topic}</p>
                    <p className="text-sm text-text-muted mt-1">
                      {formatDate(req.preferredDate)} · {formatSlot(req.preferredTimeSlot)}
                    </p>
                    {req.notes && (
                      <p className="text-sm text-text-muted mt-1">{req.notes}</p>
                    )}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium shrink-0 ${
                      req.status === 'CONFIRMED'
                        ? 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-400'
                        : req.status === 'CANCELLED'
                          ? 'bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400'
                    }`}
                  >
                    {req.status === 'CONFIRMED' && <FiCheckCircle className="w-3.5 h-3.5" />}
                    {req.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </div>
  );
}
