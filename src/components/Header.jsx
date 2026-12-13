import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Menu, X, Flower2 } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
export default function Header() {
  const [open, setOpen] = useState(false); const { count } = useCart();
  const close = () => setOpen(false);
  return <header className="site-header"><div className="container nav-wrap">
    <Link to="/" className="brand" onClick={close}><span className="brand-mark"><Flower2 size={22}/></span><span>craft<span className="brand-light">connect</span><small>INDIA, MADE BY HAND</small></span></Link>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'main-nav open' : 'main-nav'}>
      <NavLink to="/" onClick={close}>Home</NavLink><NavLink to="/collection" onClick={close}>Explore crafts</NavLink><NavLink to="/about" onClick={close}>Our story</NavLink>
      <Link to="/cart" className="cart-link" onClick={close}><ShoppingBag size={18}/> Cart <span className="cart-count">{count}</span></Link>
    </nav>
  </div></header>;
}
