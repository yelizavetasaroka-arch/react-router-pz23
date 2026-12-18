function UserAvatar({ userName }) {
  return <span className="badge">Аватар: {userName}</span>;
}

function UserMenu({ userName }) {
  return (
    <div className="card">
      <strong>UserMenu</strong>
      <UserAvatar userName={userName} />
    </div>
  );
}

function Navigation({ userName }) {
  return (
    <nav className="card">
      <strong>Navigation</strong> (не использует <code>userName</code>)
      <UserMenu userName={userName} />
    </nav>
  );
}

function Header({ userName }) {
  return (
    <header className="card">
      <strong>Header</strong> (не использует <code>userName</code>)
      <Navigation userName={userName} />
    </header>
  );
}

export default function PropDrillingDemo({ userName = "admin@example.com" }) {
  return (
    <section className="card">
      <h3>Демонстрация prop drilling</h3>
      <Header userName={userName} />
    </section>
  );
}