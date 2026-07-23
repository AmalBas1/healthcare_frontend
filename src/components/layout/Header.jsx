import "./Header.css";

function Header({ title }) {
  const role = localStorage.getItem("role");
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">Healthcare Dashboard</p>
        <h1 className="page-title">{title}</h1>
      </div>
      <button type="button" className="header-action">Bonjour, {role}</button>
    </header>
  );
}

export default Header
