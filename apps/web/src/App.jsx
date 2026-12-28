import { useMemo, useState } from 'react';
import { Search, ShoppingBag, Plus, Minus, X, ArrowRight } from 'lucide-react';

const products = [
  { id: 1, name: 'Everyday Backpack', category: 'Accessories', price: 39.9, emoji: '🎒', color: 'peach', description: 'A practical everyday backpack with room for all your essentials.' },
  { id: 2, name: 'Studio Headphones', category: 'Electronics', price: 59.0, emoji: '🎧', color: 'lavender', description: 'Comfortable headphones for music, study, and focused work.' },
  { id: 3, name: 'Classic Sneakers', category: 'Fashion', price: 74.5, emoji: '👟', color: 'mint', description: 'Simple, versatile sneakers for everyday adventures.' },
  { id: 4, name: 'Smart Desk Lamp', category: 'Home', price: 28.0, emoji: '💡', color: 'blue', description: 'A clean desk lamp to brighten your workspace.' },
  { id: 5, name: 'Travel Bottle', category: 'Accessories', price: 18.5, emoji: '🧴', color: 'yellow', description: 'A reusable bottle designed for days on the move.' },
  { id: 6, name: 'Mini Speaker', category: 'Electronics', price: 32.0, emoji: '🔊', color: 'pink', description: 'A compact speaker for your favorite playlists.' },
];

const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(n);

export default function App() {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState({});
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const visible = useMemo(() => products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);
  const add = id => setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 }));
  const change = (id, delta) => setCart(old => {
    const next = { ...old, [id]: Math.max(0, (old[id] || 0) + delta) };
    if (!next[id]) delete next[id];
    return next;
  });

  return <div className="app">
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark">A</span> arad<span>shop</span></a>
      <nav><a href="#products">Shop</a><a href="#about">About</a></nav>
      <button className="cart-button" onClick={() => setCartOpen(true)} aria-label="Open shopping cart"><ShoppingBag size={18}/> <span>Cart</span><b>{count}</b></button>
    </header>
    <main>
      <section className="hero"><div className="hero-copy"><p className="eyebrow">THE EVERYDAY EDIT</p><h1>Good finds.<br/><em>Better days.</em></h1><p className="hero-text">A little collection of useful things, picked to make everyday life feel a bit brighter.</p><a className="primary-link" href="#products">Explore the collection <ArrowRight size={17}/></a></div><div className="hero-art"><div className="sun"></div><div className="hero-card"><span>✦</span><strong>Find your<br/>everyday<br/>favorite.</strong><small>ARADSHOP · EST. 2026</small></div><div className="floating f1">🎧</div><div className="floating f2">🎒</div><div className="floating f3">✨</div></div></section>
      <section id="products" className="products-section"><div className="section-heading"><div><p className="eyebrow">A FRESH LITTLE LINEUP</p><h2>Shop the collection</h2></div><label className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." /></label></div>
        <div className="product-grid">{visible.map(p => <article className="product-card" key={p.id}><button className={`product-art ${p.color}`} onClick={() => setSelected(p)} aria-label={`View ${p.name}`}><span>{p.emoji}</span><small>QUICK VIEW ↗</small></button><div className="product-info"><div><p>{p.category}</p><h3>{p.name}</h3></div><strong>{money(p.price)}</strong></div><button className="add-button" onClick={() => add(p.id)}><Plus size={16}/> Add to cart</button></article>)}</div>
        {visible.length === 0 && <p className="empty">No products match that search. Try another word.</p>}
      </section>
      <section id="about" className="about"><span>✳</span><div><p className="eyebrow">A NOTE FROM US</p><h2>Simple things, thoughtfully picked.</h2><p>AradShop is a starter store project. The products shown are examples, ready for you to customize.</p></div></section>
    </main>
    <footer><a className="brand" href="#"><span className="brand-mark">A</span> arad<span>shop</span></a><p>Made as a learning project · 2026</p></footer>
    {selected && <div className="overlay" onClick={() => setSelected(null)}><div className="modal" onClick={e => e.stopPropagation()}><button className="close" onClick={() => setSelected(null)}><X/></button><div className={`modal-art ${selected.color}`}>{selected.emoji}</div><p className="eyebrow">{selected.category}</p><h2>{selected.name}</h2><p>{selected.description}</p><div className="modal-bottom"><strong>{money(selected.price)}</strong><button className="add-button" onClick={() => {add(selected.id);setSelected(null)}}><Plus size={16}/> Add to cart</button></div></div></div>}
    {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>Your cart ({count})</h2><button className="close" onClick={() => setCartOpen(false)}><X/></button></div>{count === 0 ? <p className="empty">Your cart is waiting for its first find.</p> : <>{products.filter(p => cart[p.id]).map(p => <div className="cart-row" key={p.id}><span className={`mini-art ${p.color}`}>{p.emoji}</span><div className="cart-detail"><strong>{p.name}</strong><small>{money(p.price)}</small><div className="quantity"><button onClick={() => change(p.id, -1)}><Minus size={13}/></button><span>{cart[p.id]}</span><button onClick={() => change(p.id, 1)}><Plus size={13}/></button></div></div><b>{money(p.price * cart[p.id])}</b></div>)}</>}<div className="cart-total"><span>Total</span><strong>{money(total)}</strong></div><p className="disclaimer">Demo only — checkout and payments are not connected.</p></aside></div>}
  </div>;
}
