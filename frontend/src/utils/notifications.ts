// Utilitaires pour les notifications d'événements
import type { Event, Reservation } from '../types';

// Demander la permission pour les notifications
export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.log('Ce navigateur ne supporte pas les notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
};

// Créer une notification pour un événement à venir
export const notifyUpcomingEvent = (event: Event, minutesBefore: number = 60) => {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return;
  }

  const eventDate = new Date(`${event.date_event} ${event.heure_event || '00:00'}`);
  const now = new Date();
  const timeUntilEvent = eventDate.getTime() - now.getTime();
  const minutesUntilEvent = timeUntilEvent / (1000 * 60);

  // Si l'événement est dans moins de X minutes
  if (minutesUntilEvent > 0 && minutesUntilEvent <= minutesBefore) {
    new Notification(`Événement à venir: ${event.titre}`, {
      body: `L'événement commence dans ${Math.round(minutesUntilEvent)} minutes`,
      icon: '/logo.svg',
      tag: `event-${event.id_event}`,
    });
  }
};

// Vérifier les événements à venir pour les réservations de l'utilisateur
export const checkUpcomingEvents = async (reservations: Reservation[], events: Event[]) => {
  const hasPermission = await requestNotificationPermission();
  if (!hasPermission) return;

  const now = new Date();
  const oneHourFromNow = new Date(now.getTime() + 60 * 60 * 1000);

  reservations.forEach((reservation) => {
    const event = events.find((e) => e.id_event === reservation.id_event);
    if (!event) return;

    const eventDate = new Date(`${event.date_event} ${event.heure_event || '00:00'}`);
    
    // Si l'événement est dans la prochaine heure
    if (eventDate >= now && eventDate <= oneHourFromNow) {
      notifyUpcomingEvent(event, 60);
    }
  });
};

// Planifier des notifications pour les événements à venir
export const scheduleEventNotifications = (event: Event) => {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return;
  }

  const eventDate = new Date(`${event.date_event} ${event.heure_event || '00:00'}`);
  const now = new Date();
  const timeUntilEvent = eventDate.getTime() - now.getTime();

  // Notification 1 heure avant
  const oneHourBefore = timeUntilEvent - (60 * 60 * 1000);
  if (oneHourBefore > 0) {
    setTimeout(() => {
      notifyUpcomingEvent(event, 60);
    }, oneHourBefore);
  }

  // Notification 15 minutes avant
  const fifteenMinutesBefore = timeUntilEvent - (15 * 60 * 1000);
  if (fifteenMinutesBefore > 0) {
    setTimeout(() => {
      notifyUpcomingEvent(event, 15);
    }, fifteenMinutesBefore);
  }
};

