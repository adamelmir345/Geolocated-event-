import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, AlertCircle } from 'lucide-react';
import Footer from '../footer/Footer';
import './Home.css';
import { Globe } from '../components/ui/globe';
import { Marquee } from '../components/ui/marquee';
import { HeroParallax } from '../components/ui/hero-parallax';
import { Component as BlogPosts } from '../components/ui/blog-posts';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCardRotation } from '../hooks/useCardRotation';
import { heroCards, geoeventProducts, geoeventPosts, testimonials, type BlogPost } from '../data/constants';
import { howItWorks, whyGeoEvent } from '../data/sectionData';
import { logoArray } from '../components/logos/MarqueeLogos';
import { useAuth } from '../contexts/AuthContext';
import Register from '../components/register/Register';
import Login from '../components/login/Login';

const Home = () => {
  const { addToRefs } = useScrollReveal();
  const { cards, isPaused, setIsPaused, activeIndex } = useCardRotation(heroCards);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showSigninModal, setShowSigninModal] = useState(false);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

  const showToast = (message: string, thenOpen: 'signin' | 'signup') => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast({ message: '', visible: false });
      if (thenOpen === 'signin') setShowSigninModal(true);
      else setShowSignupModal(true);
    }, 2000);
  };

  const handlePostClick = (_post: BlogPost) => {
    if (user) {
      navigate('/dashboard');
    } else {
      showToast('Connectez-vous pour voir les détails', 'signin');
    }
  };

  const handleReserveClick = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      showToast('Connectez-vous pour réserver', 'signin');
    }
  };

  const handleExploreClick = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      showToast('Inscrivez-vous pour explorer', 'signup');
    }
  };

  return (
    <div className="home-container">
      {/* Toast notification */}
      {toast.visible && (
        <div className="toast-notification">
          <AlertCircle size={18} />
          <span>{toast.message}</span>
        </div>
      )}

      <div className="map-background">
        <Globe className="opacity-30" />
      </div>
      <div className="map-overlay"></div>

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Explorez le monde, <br />
              <span>Vivez l&apos;instant.</span>
            </h1>
            <p className="hero-desc">
              Découvrez les meilleurs événements géolocalisés autour de vous. 
              Concerts, expositions, meetups : tout est sur la carte.
            </p>
            <button className="cta-button" onClick={handleExploreClick}>
              Commencer l&apos;exploration
            </button>
          </div>

          <div className="hero-3d-object">
            <div 
              className="card-stack"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {cards.map((card, index) => (
                <div key={card.id} className="event-card-3d" style={{ '--i': index } as React.CSSProperties}>
                  <div className="card-image" style={{ backgroundImage: `url('${card.img}')` }}>
                    <span className="card-price-badge">{card.price}</span>
                  </div>
                  <div className="card-details">
                    <h3>{card.title}</h3>
                    <p className="card-loc"><MapPin size={14} /> {card.loc}</p>
                    <div className="card-tags">
                      {card.tags.map(tag => <span key={tag} className="tag-badge">{tag}</span>)}
                    </div>
                    <button className="card-btn" onClick={handleReserveClick}>Réserver <ArrowRight size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="card-pagination-dots">
              {heroCards.map((_, index) => (
                <span key={index} className={`pagination-dot ${index === activeIndex ? 'active' : ''}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works-section">
        <h2 className="section-title">Comment ça marche ?</h2>
        <div className="how-it-works-grid">
          {howItWorks.map((item, index) => (
            <div key={index} className="how-it-works-card" ref={addToRefs} style={{ transitionDelay: `${index * 0.1}s` }}>
              <div className="how-it-works-step">{item.step}</div>
              <div className="how-it-works-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="marquee-section" ref={addToRefs}>
        <Marquee pauseOnHover speed={30} className="mt-0">
          {logoArray.map((Logo, index) => (
            <div key={index} className="relative h-full w-fit mx-[4rem] flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
              <Logo />
            </div>
          ))}
        </Marquee>
      </section>

      <section className="hero-parallax-section">
        <HeroParallax products={geoeventProducts} />
      </section>

      <BlogPosts
        title="Événements Tendance"
        description="Découvrez les événements les plus populaires et les plus appréciés de notre communauté GeoEvent"
        backgroundLabel="EVENTS"
        backgroundPosition="left"
        posts={geoeventPosts}
        className="mb-16"
        onPostClick={handlePostClick}
      />

      <section className="why-geoevent-section">
        <h2 className="section-title">Pourquoi GeoEvent ?</h2>
        <div className="why-geoevent-grid">
          {whyGeoEvent.map((item, index) => (
            <div key={index} className="why-geoevent-card" ref={addToRefs} style={{ transitionDelay: `${index * 0.15}s` }}>
              <div className="why-geoevent-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials-section">
        <h2 className="section-title">Ce qu&apos;ils en disent</h2>
        <div className="testimonials-grid">
          {testimonials.map((testi, index) => (
            <div key={index} className="testimonial-card" ref={addToRefs}>
              <div className="testi-header">
                <img src={testi.avatar} alt={testi.name} className="testi-avatar" />
                <div>
                  <h4>{testi.name}</h4>
                  <span>{testi.role}</span>
                </div>
              </div>
              <p className="testi-text">&quot;{testi.text}&quot;</p>
              <div className="testi-stars">⭐⭐⭐⭐⭐</div>
            </div>
          ))}
        </div>
      </section>

      <Footer onExploreClick={handleExploreClick} />
      
      <Register isOpen={showSignupModal} onClose={() => setShowSignupModal(false)} />
      <Login isOpen={showSigninModal} onClose={() => setShowSigninModal(false)} />
    </div>
  );
};

export default Home;
