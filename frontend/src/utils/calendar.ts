// Utilitaires pour l'export vers Google Calendar et Apple Calendar
import type { Event } from '../types';

// Formater une date au format ICS (YYYYMMDDTHHMMSS)
const formatICSDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}${month}${day}T${hours}${minutes}${seconds}`;
};

// Échapper les caractères spéciaux pour le format ICS
const escapeICS = (text: string): string => {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
};

// Générer un fichier .ics pour un événement
export const generateICSFile = (event: Event): string => {
  const startDate = new Date(`${event.date_event} ${event.heure_event || '00:00'}`);
  const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // 2 heures par défaut

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GeoEvent//Event Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:event-${event.id_event}@geoevent`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(startDate)}`,
    `DTEND:${formatICSDate(endDate)}`,
    `SUMMARY:${escapeICS(event.titre)}`,
    `DESCRIPTION:${escapeICS(event.description || '')}`,
    `LOCATION:${event.lat}, ${event.lng}`,
    `CATEGORIES:${escapeICS(event.categorie)}`,
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  return icsContent;
};

// Télécharger le fichier .ics
export const downloadICSFile = (event: Event) => {
  const icsContent = generateICSFile(event);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `event-${event.id_event}-${event.titre.replace(/\s+/g, '-')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Générer un lien Google Calendar
export const generateGoogleCalendarLink = (event: Event): string => {
  const startDate = new Date(`${event.date_event} ${event.heure_event || '00:00'}`);
  const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000);

  const formatGoogleDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.titre,
    dates: `${formatGoogleDate(startDate)}/${formatGoogleDate(endDate)}`,
    details: event.description || '',
    location: `${event.lat}, ${event.lng}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

// Générer un lien Apple Calendar (utilise le fichier .ics)
export const generateAppleCalendarLink = (event: Event): string => {
  // Apple Calendar utilise les fichiers .ics
  // On peut créer un lien data: pour ouvrir directement
  const icsContent = generateICSFile(event);
  const encoded = encodeURIComponent(icsContent);
  return `data:text/calendar;charset=utf8,${encoded}`;
};

