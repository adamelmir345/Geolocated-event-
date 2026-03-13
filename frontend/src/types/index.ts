// Types partagés pour toute l'application

export interface User {
  id_user: number;
  nom: string;
  email: string;
}

export interface Event {
  id_event: number;
  titre: string;
  description: string;
  date_event: string;
  heure_event?: string;
  lat: number;
  lng: number;
  categorie: string;
  id_user: number;
}

export interface Reservation {
  id_reservation: number;
  id_user: number;
  id_event: number;
  nombre_places: number;
  statut: string;
  created_at: string;
  event_titre?: string;
  date_event?: string;
  heure_event?: string;
}

export interface Review {
  id_review: number;
  commentaire: string;
  note: number;
  id_user: number;
  id_event: number;
  created_at: string;
  event_titre?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface EventsResponse extends ApiResponse<Event[]> {
  events?: Event[];
}

export interface ReservationsResponse extends ApiResponse<Reservation[]> {
  reservations?: Reservation[];
}

export interface ReviewsResponse extends ApiResponse<Review[]> {
  reviews?: Review[];
}
