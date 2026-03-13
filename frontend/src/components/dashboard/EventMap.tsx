// ========== COMPOSANT CARTE INTERACTIVE GOOGLE MAPS ==========
// Affiche une carte Google Maps avec tous les événements marqués comme points
// Permet de visualiser géographiquement tous les événements disponibles

import { useMemo } from 'react';
import { GoogleMap, useLoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import type { Event } from '../../types';              // Type TypeScript pour les événements
import { formatDateTime } from '../../utils/dateUtils'; // Fonction utilitaire pour formater les dates
import './EventMap.css';                               // Styles CSS pour la carte

// Constante définie en dehors du composant pour éviter les rechargements inutiles
// Liste des bibliothèques Google Maps à charger
const GOOGLE_MAPS_LIBRARIES: ('places')[] = ['places'];

// Définition des propriétés acceptées par ce composant
interface EventMapProps {
  events: Event[];                          // Liste de tous les événements à afficher sur la carte
  selectedEvent?: Event | null;             // Événement actuellement sélectionné (pour afficher l'InfoWindow)
  onEventClick?: (event: Event | null) => void; // Fonction appelée quand on clique sur un marqueur
  center?: { lat: number; lng: number };    // Centre de la carte (optionnel, Casablanca par défaut)
}

const EventMap = ({ events, selectedEvent, onEventClick, center }: EventMapProps) => {
  // Centre par défaut de la carte (Casablanca, Maroc)
  // useMemo évite de recréer cette valeur à chaque rendu
  const defaultCenter = useMemo(() => center || { lat: 33.5731, lng: -7.5898 }, [center]);
  
  // Style du conteneur de la carte (pleine largeur et hauteur)
  const mapContainerStyle = {
    width: '100%',
    height: '100%',
    minHeight: '500px',
    borderRadius: '12px'
  };

  // Options de configuration de la carte Google Maps
  const mapOptions = {
    disableDefaultUI: false,     // Garde l'interface utilisateur par défaut
    zoomControl: true,            // Affiche les contrôles de zoom (+/-)
    streetViewControl: false,     // Désactive la vue Street View
    mapTypeControl: false,        // Désactive le sélecteur de type de carte
    fullscreenControl: true,      // Active le bouton plein écran
  };

  // Récupère la clé API Google Maps depuis les variables d'environnement
  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  
  // Charge le script Google Maps avec la clé API
  // Retourne isLoaded (si chargé) et loadError (en cas d'erreur)
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: googleMapsApiKey,
    libraries: GOOGLE_MAPS_LIBRARIES,  // Bibliothèques supplémentaires à charger
  });

  // Fonction qui retourne une couleur différente selon la catégorie de l'événement
  // Permet de distinguer visuellement les différents types d'événements
  const getMarkerColor = (category: string) => {
    const colors: Record<string, string> = {
      'Musique': '#0284C7',        // Bleu
      'Sport': '#10b981',          // Vert
      'Culture': '#f59e0b',        // Orange
      'Gastronomie': '#ef4444',    // Rouge
      'Technologie': '#8b5cf6',    // Violet
    };
    // Retourne la couleur correspondante ou une couleur par défaut (gris)
    return colors[category] || '#64748b';
  };

  // ========== GESTION DES ERREURS DE CHARGEMENT ==========
  // Si une erreur s'est produite lors du chargement de Google Maps
  if (loadError) {
    return (
      <div className="event-map-container" style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '500px',
        color: '#ef4444',
        padding: '20px',
        textAlign: 'center'
      }}>
        <p style={{ marginBottom: '10px', fontWeight: 600 }}>
          Erreur de chargement de Google Maps
        </p>
        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
          {/* Message différent selon si la clé API est présente ou non */}
          {!googleMapsApiKey 
            ? 'Veuillez configurer VITE_GOOGLE_MAPS_API_KEY dans votre fichier .env'
            : 'Vérifiez votre clé API Google Maps dans la console Google Cloud'}
        </p>
      </div>
    );
  }

  // ========== ÉTAT DE CHARGEMENT ==========
  // Affiche un message pendant le chargement de Google Maps
  if (!isLoaded) {
    return (
      <div className="event-map-container" style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '500px',
        color: '#64748b'
      }}>
        Chargement de la carte...
      </div>
    );
  }

  // ========== RENDU DE LA CARTE ==========
  // Une fois Google Maps chargé, on affiche la carte avec tous les événements
  return (
    <div className="event-map-container">
      {/* Composant GoogleMap de @react-google-maps/api */}
      <GoogleMap
        mapContainerStyle={mapContainerStyle}  // Style du conteneur
        center={defaultCenter}                 // Centre initial de la carte
        zoom={12}                              // Niveau de zoom initial (12 = vue ville)
        options={mapOptions}                   // Options de configuration
      >
        {/* Pour chaque événement, créer un marqueur sur la carte */}
        {events.map((event) => (
          <Marker
            key={event.id_event}                           // Clé unique pour React
            position={{ lat: event.lat, lng: event.lng }} // Position GPS du marqueur
            onClick={() => onEventClick?.(event)}          // Clic sur le marqueur sélectionne l'événement
            title={event.titre}                            // Texte au survol du marqueur
          >
            {/* InfoWindow : fenêtre d'information affichée quand un événement est sélectionné */}
            {selectedEvent?.id_event === event.id_event && (
              <InfoWindow
                position={{ lat: event.lat, lng: event.lng }} // Position de la fenêtre
                onCloseClick={() => onEventClick?.(null)}     // Ferme la fenêtre quand on clique sur X
              >
                {/* Contenu de la fenêtre d'information */}
                <div className="map-info-window">
                  <h3>{event.titre}</h3>
                  <p className="map-info-category">{event.categorie}</p>
                  <p className="map-info-description">{event.description}</p>
                  <p className="map-info-date">
                    {formatDateTime(event.date_event, event.heure_event)}
                  </p>
                </div>
              </InfoWindow>
            )}
          </Marker>
        ))}
      </GoogleMap>
    </div>
  );
};

export default EventMap;
