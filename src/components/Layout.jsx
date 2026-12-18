import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePreferences } from "../context/PreferencesContext";
import { useWatchlist } from "../context/WatchlistContext";

const getNavClass = ({ isActive }) =>
  isActive ? "nav-link is-active" : "nav-link";

export default function Layout() {
  const { isAuth, userEmail, logout } = useAuth();
  const { theme, toggleTheme, lang, setLang, t } = usePreferences();
  const { watchlist } = useWatchlist();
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
            <span>{t.brand}</span>
          </Link>

          <nav className="nav-list" aria-label="Основная навигация">
            <NavLink to="/" end className={getNavClass}>
              {t.home}
            </NavLink>
            <NavLink to="/catalog" className={getNavClass}>
              {t.catalog}
            </NavLink>
            <NavLink to="/about" className={getNavClass}>
              {t.about}
            </NavLink>
            <NavLink to="/dashboard" className={getNavClass}>
              {t.dashboard} ({watchlist.length})
            </NavLink>
          </nav>

          <div className="auth-controls">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={toggleTheme}
            >
              {theme === "light" ? t.themeDark : t.themeLight}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setLang((prev) => (prev === "ru" ? "en" : "ru"))}
            >
              {lang.toUpperCase()}
            </button>

            {isAuth ? (
              <>
                <span className="auth-status">{userEmail}</span>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleLogout}
                >
                  {t.logout}
                </button>
              </>
            ) : (
              <NavLink to="/login" className="btn btn-primary">
                {t.login}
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