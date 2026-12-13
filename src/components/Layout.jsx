import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const getNavClass = ({ isActive }) =>
  isActive ? "nav-link is-active" : "nav-link";

export default function Layout() {
  const { isAuth, userEmail, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand">
            <span className="brand-dot" />
            <span>ServerPulse Monitor</span>
          </Link>

          <nav className="nav-list" aria-label="Основная навигация">
            <NavLink to="/" end className={getNavClass}>
              Главная
            </NavLink>
            <NavLink to="/catalog" className={getNavClass}>
              Каталог
            </NavLink>
            <NavLink to="/about" className={getNavClass}>
              О проекте
            </NavLink>
            <NavLink to="/dashboard" className={getNavClass}>
              Панель управления
            </NavLink>
          </nav>

          <div className="auth-controls">
            {isAuth ? (
              <>
                <span className="auth-status">{userEmail}</span>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleLogout}
                >
                  Выйти
                </button>
              </>
            ) : (
              <NavLink to="/login" className="btn btn-primary">
                Войти
              </NavLink>
            )}
          </div>
        </div>
      </header>

      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
}