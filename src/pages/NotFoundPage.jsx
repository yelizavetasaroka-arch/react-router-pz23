import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="not-found-box">
      <div className="not-found-code">404</div>
      <h1 className="page-title" style={{ marginBottom: 8 }}>
        Страница не найдена
      </h1>
      <p className="page-subtitle" style={{ marginBottom: 24 }}>
        Проверьте адрес страницы или вернитесь на главный экран.
      </p>
      <Link to="/" className="btn btn-primary">
        На главную
      </Link>
    </div>
  );
}