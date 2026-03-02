interface NavbarProps {
  cartCount: number
  onCartClick: () => void
  onLogoClick: () => void
}

export default function Navbar({ cartCount, onCartClick, onLogoClick }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={onLogoClick}>
          🛍️ KalamShop
        </div>
        <div className="navbar-menu">
          <button className="nav-button">Home</button>
          <button className="nav-button">Categories</button>
          <button className="nav-button">Deals</button>
          <button className="cart-button" onClick={onCartClick}>
            🛒 Cart ({cartCount})
          </button>
        </div>
      </div>
    </nav>
  )
}
