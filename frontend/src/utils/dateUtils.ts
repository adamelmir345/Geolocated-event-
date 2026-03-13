// Utilitaires pour le formatage des dates

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

export const formatDateTime = (dateString: string, heure?: string): string => {
  const formatted = formatDate(dateString);
  return heure ? `${formatted} à ${heure}` : formatted;
};

export const formatLocation = (lat: number, lng: number): string => {
  const cities = ['Casablanca', 'Marrakech', 'Rabat', 'Tanger', 'Fès', 'Agadir', 'Meknès', 'Oujda'];
  const cityIndex = Math.abs(lat + lng) % cities.length;
  return `${cities[cityIndex]}, Maroc`;
};
