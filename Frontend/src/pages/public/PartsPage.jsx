import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { formatPrice } from '../../utils/helpers';
import "../../styles/partspage.css";

const PartsListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [parts, setParts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || '';
  const brand = searchParams.get('brand') || '';
  const model = searchParams.get('model') || '';
  const year = searchParams.get('year') || '';

  const isCompatibilitySearch = Boolean(brand);

  useEffect(() => {
    const loadParts = async () => {
      setLoading(true);
      try {
        let partsRes;
        if (isCompatibilitySearch) {
          const params = new URLSearchParams({ brand });
          if (model) params.set('model', model);
          if (year) params.set('year', year);
          partsRes = await api.get(`/parts/compatible?${params.toString()}`);
        } else {
          const params = new URLSearchParams();
          if (category) params.set('category', category);
          partsRes = await api.get(`/parts?${params.toString()}`);
        }
        setParts(partsRes.data?.parts || partsRes.data || []);

        if (!categories.length) {
          const catRes = await api.get('/parts/categories');
          setCategories(catRes.data?.categories || catRes.data || []);
        }
      } catch (err) {
        console.error('Parts fetch failed:', err);
      } finally {
        setLoading(false);
      }
    };
    loadParts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, brand, model, year]);

  const updateCategory = (value) => {
    const next = new URLSearchParams();
    if (value) next.set('category', value);
    setSearchParams(next);
  };

  const clearCompatibility = () => setSearchParams({});

  return (
    <main className="parts-page">
      <h1 className="page-title">Spare Parts</h1>

      {isCompatibilitySearch ? (
        <div className="compat-banner">
          <span>
            Showing parts compatible with <strong>{brand}{model ? ` ${model}` : ''}{year ? ` (${year})` : ''}</strong>
          </span>
          <button className="btn btn--ghost" onClick={clearCompatibility}>
            Clear filter
          </button>
        </div>
      ) : (
        <div className="filters-bar">
          <select value={category} onChange={(e) => updateCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      )}

      {loading ? (
        <p className="loading-text">Loading parts…</p>
      ) : parts.length === 0 ? (
        <p className="empty-text">No parts found.</p>
      ) : (
        <div className="vehicles-grid">
          {parts.map((p) => (
            <Link to={`/parts/${p._id}`} key={p._id} className="bike-card">
              <img
                src={p.images?.[0] || '/placeholder-part.png'}
                alt={p.name}
                className="bike-card__image"
              />
              <div className="bike-card__body">
                <h3 className="bike-card__title">{p.name}</h3>
                <p className="bike-card__price">{formatPrice(p.price)}</p>
                <span className={`stock-badge stock-badge--${p.stock > 0 ? 'in' : 'out'}`}>
                  {p.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
};

export default PartsListing;