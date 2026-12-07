import { WEDDING_INFO } from '../data/weddingData';

export function downloadWeddingICS() {
  // 19 Dec 2026 14:30 WAT (UTC+1) = 13:30 UTC to 23:59 WAT (22:59 UTC)
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CalVia 2026//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:calvia-2026-wedding@calvia.cm',
    'DTSTAMP:20261207T100000Z',
    'DTSTART:20261219T133000Z',
    'DTEND:20261219T225900Z',
    `SUMMARY:Wedding of ${WEDDING_INFO.groom} & ${WEDDING_INFO.bride} (#CalVia2026)`,
    `LOCATION:${WEDDING_INFO.venue.address}`,
    'DESCRIPTION:Love Class Wedding Invitation — Solemnisation at 2:30 PM, Grand Reception at 6:00 PM at Château Beka Hoséré (Oasis Hotel), Ngaoundéré. Wedding Colors: Emerald Green, Beige & Blush Pink. Contacts: +237 670 741 078 / +237 696 987 483.',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'CalVia-2026-Wedding-19-Dec-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

