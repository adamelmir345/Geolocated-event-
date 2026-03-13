// ========== COMPOSANT CARDE D'ÉVÉNEMENT ==========
// Affiche une carte avec les informations d'un événement (titre, description, date, localisation)
// Permet de partager l'événement, l'exporter dans un calendrier et voir les détails

import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import type { Event } from '../../types';              // Type TypeScript pour les événements
import { formatDateTime } from '../../utils/dateUtils'; // Fonction utilitaire pour formater les dates
import Share from './Share';                 // Composant pour partager l'événement
import CalendarExport from './Calendar';         // Composant pour exporter dans un calendrier
import './Card.css';                              // Styles CSS pour cette carte

// Définition des propriétés acceptées par ce composant
interface CardProps {
  event: Event;              // Objet événement contenant toutes les informations
  onClick?: () => void;      // Fonction appelée quand on clique sur la carte (optionnelle)
}

const Card = ({ event, onClick }: CardProps) => {

  return (
    // Conteneur principal de la carte, cliquable pour voir les détails
    <div className="event-card" onClick={onClick}>
      {/* En-tête de la carte avec le titre et la catégorie */}
      <div className="event-card-header">
        <h3 className="event-card-title">{event.titre}</h3>
        <span className="event-card-category">{event.categorie}</span>
      </div>
      
      {/* Description de l'événement */}
      <p className="event-card-description">{event.description}</p>
      
      {/* Détails de l'événement (date/heure et coordonnées GPS) */}
      <div className="event-card-details">
        {/* Date et heure de l'événement */}
        <div className="event-card-detail-item">
          <Calendar size={16} />
          <span>{formatDateTime(event.date_event, event.heure_event)}</span>
        </div>
        
        {/* Coordonnées géographiques (latitude et longitude) */}
        <div className="event-card-detail-item">
          <MapPin size={16} />
          <span>{event.lat.toFixed(4)}, {event.lng.toFixed(4)}</span>
        </div>
      </div>
      
      {/* Actions disponibles sur la carte */}
      {/* stopPropagation empêche le clic sur ces boutons de déclencher onClick de la carte */}
      <div className="event-card-actions" onClick={(e) => e.stopPropagation()}>
        {/* Bouton pour partager l'événement sur les réseaux sociaux */}
        <Share event={event} />
        
        {/* Bouton pour exporter l'événement dans un calendrier (iCal, Google Calendar) */}
        <CalendarExport event={event} />
        
        {/* Bouton pour voir les détails complets de l'événement */}
        <button className="event-card-button" onClick={onClick}>
          Voir détails <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Card;
