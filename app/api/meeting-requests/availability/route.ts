import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { prisma } from '@/lib/db/client';

const SLOTS = ['MORNING', 'AFTERNOON', 'EVENING'] as const;

function getDayBounds(dateStr: string) {
  const start = new Date(dateStr + 'T00:00:00.000Z');
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 1);
  return { start, end };
}

/**
 * GET /api/meeting-requests/availability?date=YYYY-MM-DD
 * Returns which time slots are available for the given date.
 * GET /api/meeting-requests/availability?start=YYYY-MM-DD&end=YYYY-MM-DD
 * Returns availability for each day in the range (for calendar view).
 */
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (session.user.role !== 'CLIENT') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const start = searchParams.get('start');
    const end = searchParams.get('end');

    if (date) {
      // Single day availability
      const { start: dayStart, end: dayEnd } = getDayBounds(date);
      const booked = await prisma.meetingRequest.findMany({
        where: {
          preferredDate: { gte: dayStart, lt: dayEnd },
          status: { not: 'CANCELLED' },
        },
        select: { preferredTimeSlot: true },
      });
      const taken = new Set(booked.map((r) => r.preferredTimeSlot));
      const slots = Object.fromEntries(
        SLOTS.map((s) => [s, !taken.has(s)])
      ) as Record<(typeof SLOTS)[number], boolean>;
      return NextResponse.json({ date, slots });
    }

    if (start && end) {
      // Range: return availability for each day
      const rangeStart = new Date(start + 'T00:00:00.000Z');
      const rangeEnd = new Date(end + 'T23:59:59.999Z');
      const booked = await prisma.meetingRequest.findMany({
        where: {
          preferredDate: { gte: rangeStart, lte: rangeEnd },
          status: { not: 'CANCELLED' },
        },
        select: { preferredDate: true, preferredTimeSlot: true },
      });
      const byDay: Record<string, Set<string>> = {};
      for (const r of booked) {
        const d = r.preferredDate.toISOString().slice(0, 10);
        if (!byDay[d]) byDay[d] = new Set();
        byDay[d].add(r.preferredTimeSlot);
      }
      const out: { date: string; slots: Record<string, boolean> }[] = [];
      const curr = new Date(rangeStart);
      while (curr <= rangeEnd) {
        const d = curr.toISOString().slice(0, 10);
        const taken = byDay[d] ?? new Set();
        out.push({
          date: d,
          slots: Object.fromEntries(
            SLOTS.map((s) => [s, !taken.has(s)])
          ) as Record<string, boolean>,
        });
        curr.setUTCDate(curr.getUTCDate() + 1);
      }
      return NextResponse.json(out);
    }

    return NextResponse.json(
      { error: 'Provide date=YYYY-MM-DD or start= and end= parameters' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Availability GET error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch availability' },
      { status: 500 }
    );
  }
}
