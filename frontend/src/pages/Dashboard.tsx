import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventAPI } from '../services/api';
import { TravelCard } from '../components/ui/card-7';
import DetailsModal from '../components/dashboard/DetailsModal';
import type { Event } from '../types';
import { getCategoryConfig, truncateDescription } from '../utils/eventUtils';
import { formatLocation } from '../utils/dateUtils';
import { logError } from '../utils/errorHandler';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showEventDetails, setShowEventDetails] = useState(false);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const response = await eventAPI.getAll();
      if (response.success && response.events) {
        setEvents(response.events);
      }
    } catch (error) {
      logError('Dashboard - loadEvents', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = async (event: Event) => {
    try {
      navigate(`/dashboard/reservations?eventId=${event.id_event}`);
    } catch (error) {
      logError('Dashboard - handleBookNow', error);
    }
  };

  const handleReserve = (event: Event) => {
    setShowEventDetails(false);
    navigate(`/dashboard/reservations?eventId=${event.id_event}`);
  };

  return (
    <div className="dashboard-home">
      <div className="events-section">
        <div className="events-header">
          <h2>Événements disponibles</h2>
          <button onClick={() => navigate('/dashboard/map')} className="view-all-btn">
            Voir tout
          </button>
        </div>
        
        {loading ? (
          <div className="events-loading">
            <p>Chargement des événements...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="no-events">
            <p>Aucun événement disponible</p>
          </div>
        ) : (
          <div className="events-grid-travel">
            {events.map(event => {
              const config = getCategoryConfig(event.categorie);
              const IconComponent = config.IconComponent;
              
              return (
                <TravelCard
                  key={event.id_event}
                  imageUrl={config.image}
                  imageAlt={event.titre}
                  logo={<IconComponent className="h-6 w-6 text-white/80" />}
                  title={event.titre}
                  location={formatLocation(event.lat, event.lng)}
                  overview={truncateDescription(event.description)}
                  price={config.price}
                  pricePeriod="DH"
                  onBookNow={() => handleBookNow(event)}
                />
              );
            })}
          </div>
        )}
      </div>

      {showEventDetails && selectedEvent && (
        <DetailsModal
          event={selectedEvent}
          onClose={() => {
            setShowEventDetails(false);
            setSelectedEvent(null);
          }}
          onReserve={handleReserve}
        />
      )}
    </div>
  );
};

export default Dashboard;
