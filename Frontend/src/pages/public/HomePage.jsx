import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import "../../styles/homepage.css";

const CATEGORIES = [
  { label: 'Commuter', value: 'commuter' },
  { label: 'Sports', value: 'sports' },
  { label: 'Cruiser', value: 'cruiser' },
  { label: 'Scooter', value: 'scooter' },
  { label: 'Electric', value: 'electric' },
];

const Homepage = () => {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const [finder, setFinder] = useState({ brand: '', model: '', year: '' });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [vehiclesRes, brandsRes] = await Promise.all([
          api.get('/vehicles?limit=4&sort=-createdAt'),
          api.get('/vehicles/brands'),
        ]);
        setFeatured(vehiclesRes.data?.vehicles || vehiclesRes.data || []);
        setBrands(brandsRes.data?.brands || brandsRes.data || []);
      } catch (err) {
        console.error('Homepage load failed:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleFinderChange = (field) => (e) => {
    setFinder((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleFindParts = (e) => {
    e.preventDefault();
    if (!finder.brand) return;
    const params = new URLSearchParams(finder);
    navigate(`/parts?${params.toString()}`);
  };

  return (
    <main className="homepage">
      <section className="hero">
        <div className="hero__content">
          <h1 className="hero__title">
            New bikes. <span className="hero__title-accent">Real price.</span>
          </h1>
          <p className="hero__subtitle">
            Genuine two-wheelers and compatible spare parts, one dealer, no markup games.
          </p>
          <div className="hero__actions">
            <Link to="/vehicles" className="btn btn--primary">
              Browse Bikes
            </Link>
            <Link to="/parts" className="btn btn--ghost">
              Find Spare Parts
            </Link>
          </div>
        </div>
      </section>

      <section className="categories">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories__grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              className="category-card"
              onClick={() => navigate(`/vehicles?category=${cat.value}`)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <section className="parts-finder">
        <h2 className="section-title">Find Parts for Your Bike</h2>
        <form className="parts-finder__form" onSubmit={handleFindParts}>
          <select
            value={finder.brand}
            onChange={handleFinderChange('brand')}
            className="parts-finder__select"
            required
          >
            <option value="">Select Brand</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Model (e.g. Splendor Plus)"
            value={finder.model}
            onChange={handleFinderChange('model')}
            className="parts-finder__input"
          />

          <input
            type="number"
            placeholder="Year"
            value={finder.year}
            onChange={handleFinderChange('year')}
            className="parts-finder__input"
            min="2000"
            max="2030"
          />

          <button type="submit" className="btn btn--primary">
            Find Parts
          </button>
        </form>
      </section>

      <section className="featured">
        <h2 className="section-title">Featured Bikes</h2>
        {loading ? (
          <p className="featured__loading">Loading bikes…</p>
        ) : (
          <div className="featured__grid">
            {featured.map((bike) => (
              <Link
                to={`/vehicles/${bike._id}`}
                key={bike._id}
                className="bike-card"
              >
                <img
                  src={bike.images?.[0] || '/placeholder-bike.png'}
                  alt={`${bike.brand} ${bike.model}`}
                  className="bike-card__image"
                />
                <div className="bike-card__body">
                  <h3 className="bike-card__title">
                    {bike.brand} {bike.model}
                  </h3>
                  <p className="bike-card__price">₹{bike.price?.toLocaleString('en-IN')}</p>
                  {bike.mrp && bike.mrp > bike.price && (
                    <p className="bike-card__mrp">₹{bike.mrp.toLocaleString('en-IN')}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Homepage;