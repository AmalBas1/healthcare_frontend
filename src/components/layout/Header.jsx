function Header({ title }) {
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">Healthcare Dashboard</p>
        <h1>{title}</h1>
      </div>
      <button type="button" className="header-action">New Record</button>
    </header>
  )
}

export default Header
