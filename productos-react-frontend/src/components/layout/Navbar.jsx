import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Inicio', to: '/' },
  { label: 'Productos', to: '/products' },
  { label: 'Login', to: '/login' },
  { label: 'Registro', to: '/register' },
]

const Navbar = () => {
  return (
    <nav className="site-navbar">
      <div className="site-navbar__inner">
        <NavLink className="site-brand" to="/">
          <img className="site-brand__logo" src="/logo.jpeg" alt="Logo EFORM" />
          <span>EFORM</span>
        </NavLink>

        <div className="site-menu" aria-label="Menu principal">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) => (isActive ? 'site-menu__link is-active' : 'site-menu__link')}
              end={item.to === '/'}
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
