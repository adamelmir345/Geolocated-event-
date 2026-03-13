import { NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';
import { MapPin, LogOut, Home, Map, Calendar, Ticket, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
  onSignupClick?: () => void;
  onSigninClick?: () => void;
}

const Navbar = ({ onSignupClick, onSigninClick }: NavbarProps) => {
  const { user, logout, setShowAuthLoader } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setShowAuthLoader(true);
    setTimeout(() => {
      setShowAuthLoader(false);
      navigate('/');
    }, 1500);
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <nav className="navbar-container">
      <div className="navbar-body">
        <div 
          className="logo-container" 
          onClick={handleLogoClick}
          title="Revenir à l'accueil"
          style={{ cursor: 'pointer' }}
        >
          <div className="logo-icon"><MapPin size={28} /></div>
          <div className="logo-text"><span>Geo</span>Event</div>
        </div>

        <div className="navbar-right">
          {user && isDashboard && (
            <nav className="navbar-nav-links">
              <NavLink to="/dashboard" end className="nav-link">
                <Home size={18} />
                <span>Accueil</span>
              </NavLink>
              <NavLink to="/dashboard/map" className="nav-link">
                <Map size={18} />
                <span>Carte</span>
              </NavLink>
              <NavLink to="/dashboard/my-events" className="nav-link">
                <Calendar size={18} />
                <span>Événements</span>
              </NavLink>
              <NavLink to="/dashboard/reservations" className="nav-link">
                <Ticket size={18} />
                <span>Réservations</span>
              </NavLink>
              <NavLink to="/dashboard/reviews" className="nav-link">
                <Star size={18} />
                <span>Avis</span>
              </NavLink>
            </nav>
          )}

          <div className="auth-buttons">
          {user ? (
            <>
              <span className="user-greeting">Bonjour, {user.nom} !</span>
              <button className="btn btn-logout" onClick={handleLogout} title="Déconnexion">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              {onSigninClick && <button className="btn btn-signin" onClick={onSigninClick}>Se connecter</button>}
              {onSignupClick && <button className="btn btn-signup" onClick={onSignupClick}>S'inscrire</button>}
            </>
          )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
