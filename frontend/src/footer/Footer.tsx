import './Footer.css';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

interface FooterProps {
  onExploreClick?: () => void;
}

const Footer = ({ onExploreClick }: FooterProps) => {
  return (
    <footer className="footer-container">
      
      {/* --- 1. LA CARTE FLOTTANTE (CTA) --- */}
      <div className="footer-cta-card">
        
        {/* Partie Image (Gauche) - NOUVELLE IMAGE TERRE/MAP */}
        <div className="cta-image-container">
          <img 
            // C'est cette URL qui a changé
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop" 
            alt="Vue de la Terre connectée depuis l'espace" 
            className="cta-image"
          />
        </div>

        {/* Partie Texte (Droite) */}
        <div className="cta-content">
          <h2 className="cta-title">
            Prêt à explorer le monde ?
          </h2>
          <p className="cta-text">
            Rejoignez des milliers d'explorateurs et découvrez les événements les plus incroyables près de chez vous. Ne ratez plus rien.
          </p>
          <button className="cta-btn" onClick={onExploreClick}>Commencer maintenant</button>
        </div>
        
      </div>

      {/* --- 2. LE CONTENU DU PIED DE PAGE (Le reste ne change pas) --- */}
      <div className="footer-content">
        
        {/* Colonne Marque & Info */}
        <div className="footer-brand">
          <div className="brand-logo">
            <MapPin color="#38BDF8" size={28} /> 
            <span>GeoEvent</span>
          </div>
          <p className="brand-desc">
            La plateforme numéro 1 pour vivre des expériences locales uniques.
          </p>
          
          <div className="contact-list">
            <div className="contact-item">
              <Phone size={16} color="#64748b" />
              <span>+212 6 12 34 56 78</span>
            </div>
            <div className="contact-item">
              <Mail size={16} color="#64748b" />
              <span>support@geoevent.com</span>
            </div>
          </div>
        </div>

        {/* Colonne Liens Rapides */}
        <div className="footer-col">
          <h3>Navigation</h3>
          <ul className="footer-links">
            <li><a href="#">Accueil</a></li>
            <li><a href="#">Carte Interactive</a></li>
            <li><a href="#">Événements</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        {/* Colonne Social */}
        <div className="footer-col">
          <h3>Réseaux</h3>
          <ul className="footer-links">
            <li><a href="https://www.instagram.com/geoevent1/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="#">Twitter / X</a></li>
            <li><a href="#">LinkedIn</a></li>
            <li><a href="#">Facebook</a></li>
          </ul>
        </div>

        {/* Colonne Légal */}
        <div className="footer-col">
          <h3>Légal</h3>
          <ul className="footer-links">
            <li><a href="#">Mentions légales</a></li>
            <li><a href="#">Confidentialité</a></li>
            <li><a href="#">CGU</a></li>
            <li><a href="#">Cookies</a></li>
          </ul>
        </div>

      </div>

      {/* --- 3. BARRE DE COPYRIGHT --- */}
      <div className="footer-bottom">
        <p>© 2024 GeoEvent. Tous droits réservés.</p>
      </div>

    </footer>
  );
};

export default Footer;
