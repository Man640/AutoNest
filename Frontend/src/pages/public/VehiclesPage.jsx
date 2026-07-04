import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { formatPrice } from '../../utils/helpers';
import "../../styles/vehiclepage.css";

const CATEGORIES = ['commuter', 'sports', 'cruiser', 'scooter', 'electric'];
const SORT_OPTIONS = [
  { label: 'Newest', value: '-createdAt' },
  { label: 'Price: Low to High', value: 'price' },
  { label: 'Price: High to Low', value: '-price' },
];

const VehiclesListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [vehicles, setVehicles] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || '';
  const brand = searchParams.get('brand') || '';
  const sort = searchParams.get('sort') || '-createdAt';

  useEffect(() => {
    const loadVehicles = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (category) params.set('category', category);
        if (brand) params.set('brand', brand);
        if (sort) params.set('sort', sort);

        const [vehiclesRes, brandsRes] = await Promise.all([
          api.get(`/vehicles?${params.toString()}`),
          api.get('/vehicles/brands'),
        ]);

        setVehicles(vehiclesRes.data?.vehicles || vehiclesRes.data || []);
        setBrands(brandsRes.data?.brands || brandsRes.data || []);
      } catch (err) {
        console.error('Vehicle fetch failed:', err);
      } finally {
        setLoading(false);
      }
    };
    loadVehicles();
  }, [category, brand, sort]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  return (
    <main className="vehicles-page">
      <h1 className="page-title">Bikes</h1>

      <div className="filters-bar">
        <select value={category} onChange={(e) => updateFilter('category', e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>

        <select value={brand} onChange={(e) => updateFilter('brand', e.target.value)}>
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => updateFilter('sort', e.target.value)}>
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="loading-text">Loading bikes…</p>
      ) : vehicles.length === 0 ? (
        <p className="empty-text">No bikes match these filters.</p>
      ) : (
        <div className="vehicles-grid">
          {vehicles.map((v) => (
            <Link to={`/vehicles/${v._id}`} key={v._id} className="bike-card">
              <img
                src={v.images?.[0] || '/placeholder-bike.png'}
                alt={`${v.brand} ${v.model}`}
                className="bike-card__image"
              />
              <div className="bike-card__body">
                <h3 className="bike-card__title">
                  {v.brand} {v.model}
                </h3>
                <p className="bike-card__price">{formatPrice(v.price)}</p>
                {v.mrp && v.mrp > v.price && (
                  <p className="bike-card__mrp">{formatPrice(v.mrp)}</p>
                )}
                <span className={`stock-badge stock-badge--${v.stock > 0 ? 'in' : 'out'}`}>
                  {v.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
};

export default VehiclesListing;