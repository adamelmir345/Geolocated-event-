import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { reservationAPI, eventAPI } from '../services/api';
import { Calendar, Users } from 'lucide-react';
import type { Reservation } from '../types';
import { formatDate, formatDateTime } from '../utils/dateUtils';
import { logError } from '../utils/errorHandler';
import { checkUpcomingEvents, requestNotificationPermission } from '../utils/notifications';
import './Reservations.css';

const Reservations = () => {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReservations();
    requestNotificationPermission();
  }, []);

  useEffect(() => {
    if (reservations.length > 0) {
      checkReservationsForUpcomingEvents();
    }
  }, [reservations]);

  const loadReservations = async () => {
    try {
      setLoading(true);
      const response = await reservationAPI.getMyReservations();
      if (response.success && response.reservations) {
        setReservations(response.reservations);
      }
    } catch (error) {
      logError('Reservations - loadReservations', error);
    } finally {
      setLoading(false);
    }
  };

  const checkReservationsForUpcomingEvents = async () => {
    try {
      const eventsResponse = await eventAPI.getAll();
      if (eventsResponse.success && eventsResponse.events) {
        await checkUpcomingEvents(reservations, eventsResponse.events);
      }
    } catch (error) {
      console.error('Erreur lors de la vérification des événements à venir:', error);
    }
  };

  const getStatusColor = (statut: string) => {
    const colors: Record<string, string> = {
      'confirmée': '#10b981',
      'en attente': '#f59e0b',
      'annulée': '#ef4444',
    };
    return colors[statut] || '#64748b';
  };

  if (loading) {
    return (
      <div className="reservations-loading">
        <p>Chargement de vos réservations...</p>
      </div>
    );
  }

  return (
    <div className="reservations-container">
      <h2>Mes réservations</h2>

      {reservations.length === 0 ? (
        <div className="no-reservations">
          <p>Vous n'avez pas encore de réservations</p>
          <button onClick={() => navigate('/dashboard/map')} className="browse-button">
            Parcourir les événements
          </button>
        </div>
      ) : (
        <div className="reservations-list">
          {reservations.map(reservation => (
            <div key={reservation.id_reservation} className="reservation-card">
              <div className="reservation-header">
                <h3>{reservation.event_titre || 'Événement'}</h3>
                <span
                  className="reservation-status"
                  style={{ backgroundColor: getStatusColor(reservation.statut) }}
                >
                  {reservation.statut}
                </span>
              </div>
              <div className="reservation-details">
                <div className="reservation-detail-item">
                  <Calendar size={16} />
                  <span>
                    {reservation.date_event && formatDateTime(reservation.date_event, reservation.heure_event)}
                  </span>
                </div>
                <div className="reservation-detail-item">
                  <Users size={16} />
                  <span>{reservation.nombre_places} place(s)</span>
                </div>
                <div className="reservation-detail-item">
                  <span>Réservé le {formatDate(reservation.created_at)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reservations;
