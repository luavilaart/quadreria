/** Convert local event date/time into ISO 8601 with the event's IANA timezone offset. */
export function eventDateTime(date: string, time?: string | null, timezone = 'America/Tegucigalpa'): string {
  if (!time || !/^\d{2}:\d{2}/.test(time)) return date;
  const clock = time.slice(0, 8).padEnd(8, ':00');
  const probe = new Date(`${date}T${clock}Z`);
  if (Number.isNaN(probe.getTime())) return date;
  try {
    const offset = new Intl.DateTimeFormat('en-US', { timeZone: timezone, timeZoneName: 'longOffset' })
      .formatToParts(probe).find(p => p.type === 'timeZoneName')?.value;
    const suffix = offset === 'GMT' ? '+00:00' : offset?.replace('GMT', '');
    return suffix ? `${date}T${clock}${suffix}` : date;
  } catch { return date; }
}
