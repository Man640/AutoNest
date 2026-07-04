import { useState } from 'react';
import "../../styles/navbar.css"
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cart?.items?.length || 0;

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `navbar__link${isActive ? ' navbar__link--active' : ''}`;

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          Auto<span className="navbar__logo-accent">Nest</span>
        </Link>

        <nav className={`navbar__nav${menuOpen ? ' navbar__nav--open' : ''}`}>
          <NavLink to="/vehicles" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            Bikes
          </NavLink>
          <NavLink to="/parts" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            Spare Parts
          </NavLink>

          {user?.role === 'admin' && (
            <NavLink to="/admin" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Admin
            </NavLink>
          )}

          <div className="navbar__actions">
            <Link to="/cart" className="navbar__cart" onClick={() => setMenuOpen(false)}>
              Cart
              {cartCount > 0 && <span className="navbar__cart-badge">{cartCount}</span>}
            </Link>

            {user ? (
              <div className="navbar__user">
                <Link to="/profile" className="navbar__link" onClick={() => setMenuOpen(false)}>
                  {user.name?.split(' ')[0] || 'Profile'}
                </Link>
                <button className="btn btn--ghost" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="btn btn--primary"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </nav>

        <button
          className="navbar__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};

export default Navbar;