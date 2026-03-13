import { useState } from 'react';
import { Search as SearchIcon, Filter, X } from 'lucide-react';
import './Search.css';

interface SearchProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: FilterOptions) => void;
}

interface FilterOptions {
  category: string;
  dateRange: string;
  priceRange: string;
}

const Search = ({ onSearch, onFilterChange }: SearchProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    category: '',
    dateRange: '',
    priceRange: ''
  });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    setFilters({ category: '', dateRange: '', priceRange: '' });
    onFilterChange({ category: '', dateRange: '', priceRange: '' });
  };

  return (
    <div className="event-search-container">
      <div className="search-bar">
        <SearchIcon size={20} className="search-icon" />
        <input
          type="text"
          placeholder="Rechercher un événement, une ville, une catégorie..."
          value={searchQuery}
          onChange={handleSearch}
          className="search-input"
        />
        <button
          className="filter-toggle"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={20} />
          Filtres
        </button>
      </div>

      {showFilters && (
        <div className="filters-panel">
          <div className="filter-group">
            <label>Catégorie</label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">Toutes les catégories</option>
              <option value="Musique">Musique</option>
              <option value="Sport">Sport</option>
              <option value="Culture">Culture</option>
              <option value="Gastronomie">Gastronomie</option>
              <option value="Technologie">Technologie</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Date</label>
            <select
              value={filters.dateRange}
              onChange={(e) => handleFilterChange('dateRange', e.target.value)}
            >
              <option value="">Toutes les dates</option>
              <option value="today">Aujourd'hui</option>
              <option value="week">Cette semaine</option>
              <option value="month">Ce mois</option>
              <option value="upcoming">À venir</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Prix</label>
            <select
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            >
              <option value="">Tous les prix</option>
              <option value="free">Gratuit</option>
              <option value="low">Moins de 100 DH</option>
              <option value="medium">100-500 DH</option>
              <option value="high">Plus de 500 DH</option>
            </select>
          </div>

          <button className="clear-filters" onClick={clearFilters}>
            <X size={16} />
            Réinitialiser
          </button>
        </div>
      )}
    </div>
  );
};

export default Search;
