const MY_TIMEZONE = 'Asia/Kuala_Lumpur';

export function formatMalaysiaTime(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-MY', {
    timeZone: MY_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

export function formatMalaysiaClockShort(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: MY_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

export function formatMalaysiaDateShort(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-MY', {
    timeZone: MY_TIMEZONE,
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  }).format(date);
}

export function formatMalaysiaFull(date: Date = new Date()): string {
  return (
    new Intl.DateTimeFormat('en-MY', {
      timeZone: MY_TIMEZONE,
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date) + ' MYT (UTC+8)'
  );
}
