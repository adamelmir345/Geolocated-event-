import type { User, Event, Reservation, Review, EventsResponse, ReservationsResponse, ReviewsResponse } from '../types';

// Types de réponse
interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: User;
}

interface RegisterResponse {
  success: boolean;
  message: string;
  userId: number;
}

interface MessageResponse {
  success: boolean;
  message: string;
}

interface ShareLinksResponse {
  success: boolean;
  event: { id: number; titre: string; description: string };
  shareLinks: {
    facebook: string;
    twitter: string;
    whatsapp: string;
    linkedin: string;
    email: string;
    direct: string;
  };
}

// URL de base de l'API
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Fonction utilitaire pour les requêtes HTTP
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    },
    credentials: 'include',
    ...options,
  };

  const response = await fetch(url, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Une erreur est survenue');
  }

  return data as T;
}

// API Utilisateurs
export const userAPI = {
  register: (nom: string, email: string, password: string): Promise<RegisterResponse> => {
    return request<RegisterResponse>('/users/register', {
      method: 'POST',
      body: JSON.stringify({ nom, email, password }),
    });
  },

  login: (email: string, password: string): Promise<LoginResponse> => {
    return request<LoginResponse>('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  getProfile: (): Promise<{ success: boolean; user: User }> => {
    return request<{ success: boolean; user: User }>('/users/me');
  },

  logout: (): Promise<MessageResponse> => {
    return request<MessageResponse>('/users/logout', { method: 'POST' });
  },
};

// API Événements
export const eventAPI = {
  getAll: (): Promise<EventsResponse> => {
    return request<EventsResponse>('/events');
  },

  getById: (id: number): Promise<{ success: boolean; event: Event }> => {
    return request<{ success: boolean; event: Event }>(`/events/${id}`);
  },

  getMyEvents: (): Promise<EventsResponse> => {
    return request<EventsResponse>('/events/my/events');
  },

  create: (eventData: Partial<Event>): Promise<{ success: boolean; eventId: number }> => {
    return request<{ success: boolean; eventId: number }>('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  },

  update: (id: number, eventData: Partial<Event>): Promise<MessageResponse> => {
    return request<MessageResponse>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(eventData),
    });
  },

  delete: (id: number): Promise<MessageResponse> => {
    return request<MessageResponse>(`/events/${id}`, { method: 'DELETE' });
  },

  getShareLinks: (id: number): Promise<ShareLinksResponse> => {
    return request<ShareLinksResponse>(`/events/${id}/share`);
  },
};

// API Avis
export const reviewAPI = {
  getAll: (): Promise<ReviewsResponse> => {
    return request<ReviewsResponse>('/reviews');
  },

  getMyReviews: (): Promise<ReviewsResponse> => {
    return request<ReviewsResponse>('/reviews/my');
  },

  create: (reviewData: Partial<Review>): Promise<{ success: boolean; reviewId: number }> => {
    return request<{ success: boolean; reviewId: number }>('/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  },
};

// API Réservations
export const reservationAPI = {
  getAll: (): Promise<ReservationsResponse> => {
    return request<ReservationsResponse>('/reservations');
  },

  getMyReservations: (): Promise<ReservationsResponse> => {
    return request<ReservationsResponse>('/reservations/my');
  },

  create: (reservationData: Partial<Reservation>): Promise<{ success: boolean; reservationId: number }> => {
    return request<{ success: boolean; reservationId: number }>('/reservations', {
      method: 'POST',
      body: JSON.stringify(reservationData),
    });
  },
};
