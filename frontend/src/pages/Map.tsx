import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EventMap from '../components/dashboard/EventMap';
import Search from '../components/dashboard/Search';
import Card from '../components/dashboard/Card';
import DetailsModal from '../components/dashboard/DetailsModal';
import { eventAPI } from '../services/api';
import type { Event } from '../types';
import { logError } from '../utils/errorHandler';
import './Map.css';

const MapView = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [showEventDetails, setShowEventDetails] = useState(false);

  useEffect(() => {
    loadEvents();
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.log('Erreur de géolocalisation:', error);
        }
      );
    }
  };

  const loadEvents = async () => {
    try {
      setLoading(true);
      const response = await eventAPI.getAll();
      if (response.success && response.events) {
        setEvents(response.events);
        setFilteredEvents(response.events);
      }
    } catch (error) {
      logError('Map - loadEvents', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredEvents(events);
      return;
    }

    const filtered = events.filter(event =>
      event.titre.toLowerCase().includes(query.toLowerCase()) ||
      event.description.toLowerCase().includes(query.toLowerCase()) ||
      event.categorie.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredEvents(filtered);
  };

  const handleFilterChange = (filters: any) => {
    let filtered = [...events];

    if (filters.category) {
      filtered = filtered.filter(e => e.categorie === filters.category);
    }

    if (filters.dateRange) {
      const now = new Date();
      filtered = filtered.filter(e => {
        const eventDate = new Date(e.date_event);
        switch (filters.dateRange) {
          case 'today':
            return eventDate.toDateString() === now.toDateString();
          case 'week':
            const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
            return eventDate >= now && eventDate <= weekFromNow;
          case 'month':
            const monthFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
            return eventDate >= now && eventDate <= monthFromNow;
          case 'upcoming':
            return eventDate >= now;
          default:
            return true;
        }
      });
    }

    setFilteredEvents(filtered);
  };

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setShowEventDetails(true);
  };

  const handleReserve = (event: Event) => {
    setShowEventDetails(false);
    navigate(`/dashboard/reservations?eventId=${event.id_event}`);
  };

  if (loading) {
    return (
      <div className="map-view-loading">
        <p>Chargement des événements...</p>
      </div>
    );
  }

  return (
    <div className="map-view-container">
      <div className="map-view-header">
        <h2>Carte interactive</h2>
        <div className="view-toggle">
          <button
            className={viewMode === 'map' ? 'active' : ''}
            onClick={() => setViewMode('map')}
          >
            Carte
          </button>
          <button
            className={viewMode === 'list' ? 'active' : ''}
            onClick={() => setViewMode('list')}
          >
            Liste
          </button>
        </div>
      </div>

      <Search onSearch={handleSearch} onFilterChange={handleFilterChange} />

      <div className="map-view-content">
        {viewMode === 'map' ? (
          <div className="map-wrapper">
            <EventMap
              events={filteredEvents}
              selectedEvent={selectedEvent}
              onEventClick={handleEventClick}
              center={userLocation || undefined}
            />
          </div>
        ) : (
          <div className="events-list">
            {filteredEvents.length === 0 ? (
              <p className="no-events">Aucun événement trouvé</p>
            ) : (
              filteredEvents.map(event => (
                <Card
                  key={event.id_event}
                  event={event}
                  onClick={() => handleEventClick(event)}
                />
              ))
            )}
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

export default MapView;
