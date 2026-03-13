import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventAPI } from '../services/api';
import Card from '../components/dashboard/Card';
import DetailsModal from '../components/dashboard/DetailsModal';
import type { Event } from '../types';
import { logError } from '../utils/errorHandler';
import './Events.css';

const Events = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showEventDetails, setShowEventDetails] = useState(false);

  useEffect(() => {
    loadMyEvents();
  }, []);

  const loadMyEvents = async () => {
    try {
      setLoading(true);
      const response = await eventAPI.getMyEvents();
      if (response.success && response.events) {
        setEvents(response.events);
      }
    } catch (error) {
      logError('Events - loadMyEvents', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="my-events-loading">
        <p>Chargement de vos événements...</p>
      </div>
    );
  }

  return (
    <div className="my-events-container">
      <div className="my-events-header">
        <h2>Mes événements</h2>
        <button onClick={() => navigate('/dashboard/create-event')} className="create-button">
          + Créer un événement
        </button>
      </div>

      {events.length === 0 ? (
        <div className="no-events">
          <p>Vous n'avez pas encore créé d'événement</p>
          <button onClick={() => navigate('/dashboard/create-event')} className="create-button">
            Créer mon premier événement
          </button>
        </div>
      ) : (
        <div className="events-grid">
          {events.map(event => (
            <Card 
              key={event.id_event} 
              event={event}
              onClick={() => {
                setSelectedEvent(event);
                setShowEventDetails(true);
              }}
            />
          ))}
        </div>
      )}

      {showEventDetails && selectedEvent && (
        <DetailsModal
          event={selectedEvent}
          onClose={() => {
            setShowEventDetails(false);
            setSelectedEvent(null);
          }}
        />
      )}
    </div>
  );
};

export default Events;
