import { X, MapPin, Calendar as CalendarIcon, Clock, Tag, Share2 } from 'lucide-react';
import type { Event } from '../../types';
import { formatDateTime } from '../../utils/dateUtils';
import Share from './Share';
import Calendar from './Calendar';
import './DetailsModal.css';

interface DetailsModalProps {
  event: Event | null;
  onClose: () => void;
  onReserve?: (event: Event) => void;
}

const DetailsModal = ({ event, onClose, onReserve }: DetailsModalProps) => {
  if (!event) return null;

  return (
    <div className="event-modal-overlay" onClick={onClose}>
      <div className="event-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="event-modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="event-modal-header">
          <h2>{event.titre}</h2>
          <span className="event-modal-category">{event.categorie}</span>
        </div>

        <div className="event-modal-body">
          <p className="event-modal-description">{event.description}</p>

          <div className="event-modal-details">
            <div className="event-modal-detail-item">
              <CalendarIcon size={20} />
              <div>
                <strong>Date et heure</strong>
                <p>{formatDateTime(event.date_event, event.heure_event)}</p>
              </div>
            </div>

            <div className="event-modal-detail-item">
              <MapPin size={20} />
              <div>
                <strong>Localisation</strong>
                <p>{event.lat.toFixed(4)}, {event.lng.toFixed(4)}</p>
              </div>
            </div>

            <div className="event-modal-detail-item">
              <Tag size={20} />
              <div>
                <strong>Catégorie</strong>
                <p>{event.categorie}</p>
              </div>
            </div>
          </div>

          <div className="event-modal-actions">
            <div className="event-modal-share-actions">
              <Share event={event} />
              <Calendar event={event} />
            </div>
            {onReserve && (
              <button className="event-modal-reserve-btn" onClick={() => onReserve(event)}>
                Réserver maintenant
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;

