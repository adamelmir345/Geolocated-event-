import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { eventAPI } from '../services/api';
import type { Event } from '../types';
import { MapPin, Calendar, Clock, Tag } from 'lucide-react';
import './NewEvent.css';

const NewEvent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    date_event: '',
    heure_event: '',
    lat: '',
    lng: '',
    categorie: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const eventData: Partial<Event> = {
        titre: formData.titre,
        description: formData.description,
        date_event: formData.date_event,
        heure_event: formData.heure_event || undefined,
        lat: parseFloat(formData.lat),
        lng: parseFloat(formData.lng),
        categorie: formData.categorie,
        id_user: user?.id_user,
      };

      const response = await eventAPI.create(eventData);
      
      if (response.success) {
        setSuccess('Événement créé avec succès !');
        setTimeout(() => {
          navigate('/dashboard/my-events');
        }, 2000);
      }
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de la création de l\'événement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-event-container">
      <h2>Créer un événement</h2>

      <form onSubmit={handleSubmit} className="create-event-form">
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}
        {success && (
          <div className="form-success">
            {success}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="titre">
            <Tag size={16} />
            Titre de l'événement *
          </label>
          <input
            type="text"
            id="titre"
            name="titre"
            value={formData.titre}
            onChange={handleChange}
            required
            placeholder="Ex: Festival de Jazz à Casablanca"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={5}
            placeholder="Décrivez votre événement..."
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date_event">
              <Calendar size={16} />
              Date *
            </label>
            <input
              type="date"
              id="date_event"
              name="date_event"
              value={formData.date_event}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="heure_event">
              <Clock size={16} />
              Heure
            </label>
            <input
              type="time"
              id="heure_event"
              name="heure_event"
              value={formData.heure_event}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="lat">
              <MapPin size={16} />
              Latitude *
            </label>
            <input
              type="number"
              id="lat"
              name="lat"
              value={formData.lat}
              onChange={handleChange}
              required
              step="any"
              placeholder="Ex: 33.5731"
            />
          </div>

          <div className="form-group">
            <label htmlFor="lng">
              <MapPin size={16} />
              Longitude *
            </label>
            <input
              type="number"
              id="lng"
              name="lng"
              value={formData.lng}
              onChange={handleChange}
              required
              step="any"
              placeholder="Ex: -7.5898"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="categorie">Catégorie *</label>
          <select
            id="categorie"
            name="categorie"
            value={formData.categorie}
            onChange={handleChange}
            required
          >
            <option value="">Sélectionnez une catégorie</option>
            <option value="Musique">Musique</option>
            <option value="Sport">Sport</option>
            <option value="Culture">Culture</option>
            <option value="Gastronomie">Gastronomie</option>
            <option value="Technologie">Technologie</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/dashboard')} className="cancel-button">
            Annuler
          </button>
          <button type="submit" disabled={loading} className="submit-button">
            {loading ? 'Création...' : 'Créer l\'événement'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewEvent;
