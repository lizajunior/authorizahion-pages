import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <button className="icon-btn icon-btn--back" aria-label="Назад">&lt;</button>
      <button className="icon-btn icon-btn--close" aria-label="Закрыть">✕</button>
    </header>
  )
}

export default Header