import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../CartSlice.jsx';
import CartItem from './CartItem.jsx';

// Mount beneath the Redux Provider; the store registers CartSlice as `cart`.
const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=360&q=80`;

export const plantCategories = [
  {
    name: 'Air-Purifying Plants',
    plants: [
      { id: 'snake-plant', name: 'Snake Plant', price: 18, image: photo('photo-1593482892290-f54927ae1bb6'), description: 'Upright foliage that thrives in indirect light.' },
      { id: 'peace-lily', name: 'Peace Lily', price: 24, image: photo('photo-1416879595882-3373a0480b5b'), description: 'Glossy leaves and graceful white blooms.' },
      { id: 'spider-plant', name: 'Spider Plant', price: 14, image: photo('photo-1459411552884-841db9b3cc2a'), description: 'Arching leaves with charming baby plantlets.' },
      { id: 'rubber-plant', name: 'Rubber Plant', price: 29, image: photo('photo-1501004318641-b39e6451bec6'), description: 'Bold, glossy foliage for a bright corner.' },
      { id: 'boston-fern', name: 'Boston Fern', price: 22, image: photo('photo-1441974231531-c6227db76b6e'), description: 'Feathery fronds that enjoy humid rooms.' },
      { id: 'golden-pothos', name: 'Golden Pothos', price: 16, image: photo('photo-1485955900006-10f4d324d411'), description: 'Easy-growing vines with golden variegation.' },
    ],
  },
  {
    name: 'Aromatic Plants',
    plants: [
      { id: 'lavender', name: 'Lavender', price: 19, image: photo('photo-1499002238440-d264edd596ec'), description: 'Fragrant purple flowers for a sunny window.' },
      { id: 'rosemary', name: 'Rosemary', price: 15, image: photo('photo-1466692476868-aef1dfb1e735'), description: 'An aromatic herb with needle-like leaves.' },
      { id: 'sweet-basil', name: 'Sweet Basil', price: 12, image: photo('photo-1416879595882-3373a0480b5b'), description: 'Fresh culinary leaves; loves bright light.' },
      { id: 'peppermint', name: 'Peppermint', price: 11, image: photo('photo-1501004318641-b39e6451bec6'), description: 'Refreshing scented foliage in a compact pot.' },
      { id: 'jasmine', name: 'Jasmine', price: 26, image: photo('photo-1459411552884-841db9b3cc2a'), description: 'Delicate flowers with a sweet fragrance.' },
      { id: 'lemon-balm', name: 'Lemon Balm', price: 13, image: photo('photo-1485955900006-10f4d324d411'), description: 'Soft green leaves with a lemony scent.' },
    ],
  },
  {
    name: 'Low-Maintenance Plants',
    plants: [
      { id: 'zz-plant', name: 'ZZ Plant', price: 25, image: photo('photo-1593482892290-f54927ae1bb6'), description: 'Glossy leaves and a forgiving watering schedule.' },
      { id: 'jade-plant', name: 'Jade Plant', price: 17, image: photo('photo-1485955900006-10f4d324d411'), description: 'A sturdy succulent with rounded leaves.' },
      { id: 'aloe-vera', name: 'Aloe Vera', price: 16, image: photo('photo-1501004318641-b39e6451bec6'), description: 'Sculptural succulent for a bright windowsill.' },
      { id: 'haworthia', name: 'Zebra Haworthia', price: 12, image: photo('photo-1459411552884-841db9b3cc2a'), description: 'A small striped succulent for limited spaces.' },
      { id: 'cast-iron-plant', name: 'Cast Iron Plant', price: 28, image: photo('photo-1416879595882-3373a0480b5b'), description: 'Resilient foliage that tolerates lower light.' },
      { id: 'ponytail-palm', name: 'Ponytail Palm', price: 32, image: photo('photo-1466692476868-aef1dfb1e735'), description: 'A sculptural trunk topped with cascading leaves.' },
    ],
  },
];

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export default function ProductList({ onNavigateHome }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [page, setPage] = useState('plants');
  const [announcement, setAnnouncement] = useState('');
  const totalQuantity = items.reduce((sum, item) => sum + Number(item.quantity), 0);
  const addedIds = new Set(items.map((item) => item.id));

  const handleAddToCart = (plant) => {
    if (addedIds.has(plant.id)) return;
    dispatch(addItem({ ...plant, quantity: 1 }));
    setAnnouncement(`${plant.name} added to your cart.`);
  };

  const continueShopping = () => setPage('plants');

  return (
    <div className="paradise-shop">
      <style>{`
        .paradise-shop { min-height: 100vh; background: #f4f7f2; color: #183b25; font-family: Arial, sans-serif; }
        .paradise-shop * { box-sizing: border-box; }
        .paradise-nav { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; padding: 18px 5%; background: #205b35; color: white; }
        .paradise-brand { font-size: 1.4rem; font-weight: bold; }
        .paradise-links { display: flex; align-items: center; gap: 18px; }
        .paradise-nav a, .paradise-nav button { color: white; font: inherit; background: transparent; border: 0; text-decoration: none; cursor: pointer; padding: 8px; }
        .paradise-nav [aria-current="page"] { text-decoration: underline; text-underline-offset: 6px; }
        .paradise-nav a:focus-visible, .paradise-shop button:focus-visible { outline: 3px solid #e2b44c; outline-offset: 4px; }
        .paradise-count { background: white; color: #205b35; border-radius: 20px; padding: 3px 8px; margin-left: 5px; font-weight: bold; }
        .paradise-main { max-width: 1200px; margin: auto; padding: 28px 20px 60px; }
        .paradise-main h1, .paradise-category h2 { text-align: center; }
        .paradise-category { margin-top: 38px; }
        .paradise-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
        .paradise-card { background: white; border: 1px solid #d4dfd4; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 3px 10px #183b2510; }
        .paradise-card img { width: 100%; height: 190px; object-fit: cover; }
        .paradise-card-body { padding: 18px; flex: 1; display: flex; flex-direction: column; }
        .paradise-card h3 { margin: 0 0 10px; }
        .paradise-description { flex: 1; color: #48634f; line-height: 1.5; }
        .paradise-price { font-weight: bold; font-size: 1.15rem; }
        .paradise-add { padding: 12px; border: 0; border-radius: 6px; background: #246b3c; color: white; font-weight: bold; cursor: pointer; }
        .paradise-add:hover:not(:disabled) { background: #184b29; }
        .paradise-add:disabled { background: #dce5dc; color: #435543; cursor: not-allowed; }
        .paradise-status { min-height: 24px; text-align: center; }
        @media (max-width: 420px) { .paradise-grid { grid-template-columns: 1fr; } .paradise-links { gap: 4px; } }
      `}</style>

      {/* This navigation stays mounted when switching between Plants and Cart. */}
      <nav className="paradise-nav" aria-label="Main navigation">
        <span className="paradise-brand">Paradise Nursery</span>
        <div className="paradise-links">
          <a href="/" onClick={onNavigateHome ? (event) => { event.preventDefault(); onNavigateHome(); } : undefined}>Home</a>
          <button type="button" onClick={continueShopping} aria-current={page === 'plants' ? 'page' : undefined}>Plants</button>
          <button type="button" onClick={() => setPage('cart')} aria-current={page === 'cart' ? 'page' : undefined} aria-label={`Cart, ${totalQuantity} items`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{ verticalAlign: 'middle' }}>
              <path d="M2 3h3l3 12h11l3-9H6" />
              <circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" />
            </svg>
            {' '}Cart <span className="paradise-count" aria-live="polite" aria-atomic="true">{totalQuantity}</span>
          </button>
        </div>
      </nav>

      <main className="paradise-main">
        {page === 'cart' ? (
          <CartItem onContinueShopping={continueShopping} />
        ) : (
          <>
            <h1>Find Your Perfect Houseplant</h1>
            <p style={{ textAlign: 'center' }}>Bring home a little greenery from Paradise Nursery.</p>
            <p className="paradise-status" role="status">{announcement}</p>
            {plantCategories.map((category, index) => (
              <section className="paradise-category" key={category.name} aria-labelledby={`category-${index}`}>
                <h2 id={`category-${index}`}>{category.name}</h2>
                <div className="paradise-grid">
                  {category.plants.map((plant) => {
                    const isAdded = addedIds.has(plant.id);
                    return (
                      <article className="paradise-card" key={plant.id}>
                        <img src={plant.image} alt={plant.name} loading="lazy" width="360" height="190" />
                        <div className="paradise-card-body">
                          <h3>{plant.name}</h3>
                          <p className="paradise-description">{plant.description}</p>
                          <p className="paradise-price">{currency.format(plant.price)}</p>
                          <button type="button" className="paradise-add" disabled={isAdded} onClick={() => handleAddToCart(plant)} aria-label={isAdded ? `${plant.name} already in cart` : `Add ${plant.name} to cart`}>
                            {isAdded ? 'Added to Cart' : 'Add to Cart'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </>
        )}
      </main>
    </div>
  );
}