import React from 'react';
import { Search, Map, Heart, Share2, MapPin, Zap, Shield } from 'lucide-react';

export interface HowItWorksItem {
  step: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface WhyGeoEventItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const howItWorks: HowItWorksItem[] = [
  { step: 1, title: "Recherchez", description: "Trouvez des événements près de vous en quelques clics", icon: <Search size={40} /> },
  { step: 2, title: "Explorez", description: "Découvrez les meilleurs événements géolocalisés", icon: <Map size={40} /> },
  { step: 3, title: "Réservez", description: "Réservez votre place en un instant", icon: <Heart size={40} /> },
  { step: 4, title: "Partagez", description: "Invitez vos amis et partagez vos découvertes", icon: <Share2 size={40} /> }
];

export const whyGeoEvent: WhyGeoEventItem[] = [
  { title: "Géolocalisation Précise", description: "Trouvez des événements à moins de 5km de chez vous", icon: <MapPin size={40} /> },
  { title: "Temps Réel", description: "Voyez ce qui se passe maintenant, partout autour de vous", icon: <Zap size={40} /> },
  { title: "Sécurisé & Fiable", description: "Plateforme sécurisée avec des événements vérifiés", icon: <Shield size={40} /> }
];
