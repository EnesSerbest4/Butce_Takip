import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link 
          to="/dashboard" 
          style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'inherit' }}
        >
          <img 
            src="/Butce_Takip.webp" 
            alt="Logo" 
            style={{ width: '32px', height: '32px', objectFit: 'contain', borderRadius: '6px' }} 
          />
          <span>Kişisel Bütçe ve Harcama Takibi</span>
        </Link>
      </div>

      <div className="navbar-links">
        <Link
          to="/dashboard"
          className={location.pathname === '/dashboard' ? 'active' : ''}
        >
          Özet & İşlemler
        </Link>
        <Link
          to="/accounts"
          className={location.pathname === '/accounts' ? 'active' : ''}
        >
          Hesaplarım
        </Link>
        <Link
          to="/categories"
          className={location.pathname === '/categories' ? 'active' : ''}
        >
          Kategoriler
        </Link>
      </div>

      <div className="navbar-user">
        <span>{user?.adSoyad || user?.email}</span>
        <button onClick={handleLogout} className="btn-logout">
          Çıkış Yap
        </button>
      </div>
    </nav>
  );
};

export default Navbar;