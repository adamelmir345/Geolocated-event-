import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './Navbar/Navbar';
import Home from './home/Home';
import Layout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import MapView from './pages/Map';
import Events from './pages/Events';
import Reservations from './pages/Reservations';
import Reviews from './pages/Reviews';
import NewEvent from './pages/NewEvent';
import Register from './components/register/Register';
import Login from './components/login/Login';
import BlockLoader from './components/ui/block-loader';
import OfflineIndicator from './components/ui/OfflineIndicator';

const PublicRoutes = () => {
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showSigninModal, setShowSigninModal] = useState(false);
  const { showAuthLoader } = useAuth();

  return (
    <div className="App">
      <OfflineIndicator />
      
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
            Connexion réussie...
          </p>
        </div>
      )}
      
      <Navbar 
        onSignupClick={() => setShowSignupModal(true)}
        onSigninClick={() => setShowSigninModal(true)}
      />
      
      <Home />
      
      <Register isOpen={showSignupModal} onClose={() => setShowSignupModal(false)} />
      <Login isOpen={showSigninModal} onClose={() => setShowSigninModal(false)} />
    </div>
  );
};

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.125rem',
        color: '#64748b'
      }}>
        Chargement...
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/" replace />;
};

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<PublicRoutes />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="map" element={<MapView />} />
              <Route path="my-events" element={<Events />} />
              <Route path="reservations" element={<Reservations />} />
              <Route path="reviews" element={<Reviews />} />
              <Route path="create-event" element={<NewEvent />} />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
