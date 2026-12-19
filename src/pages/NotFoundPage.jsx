import { Link } from "react-router-dom";
import { usePreferences } from "../context/PreferencesContext";

export default function NotFoundPage() {
  const { t } = usePreferences();

  return (
    <div className="not-found-box">
      <div className="not-found-code">404</div>
      <h1 className="page-title" style={{ marginBottom: 8 }}>
        {t.notFoundTitle}
      </h1>
      <p className="page-subtitle" style={{ marginBottom: 24 }}>
        {t.notFoundSubtitle}
      </p>
      <Link to="/" className="btn btn-primary">
        {t.goHome}
      </Link>
    </div>
  );
}