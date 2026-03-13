import { Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../Navbar/Navbar';
import BlockLoader from '../components/ui/block-loader';
import { Globe } from '../components/ui/globe';
import './Layout.css';

const Layout = () => {
  const { showAuthLoader } = useAuth();
  const location = useLocation();
  const isMapPage = location.pathname === '/dashboard/map';

  return (
    <div className="dashboard-layout">
      {showAuthLoader && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10000,
          gap: '20px'
        }}>
          <BlockLoader
            blockColor="bg-blue-500"
            borderColor="border-blue-500"
            size={80}
            gap={6}
            speed={1.2}
          />
          <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 600 }}>
            Déconnexion...
          </p>
        </div>
      )}
      
      {!isMapPage && (
        <>
          <div className="map-background">
            <Globe className="opacity-30" />
          </div>
          <div className="map-overlay"></div>
        </>
      )}
      
      <Navbar onSignupClick={undefined} onSigninClick={undefined} />
      
      <div className="dashboard-layout-content">
        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
