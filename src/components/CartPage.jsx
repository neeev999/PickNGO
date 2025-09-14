import React, { useMemo } from 'react';

export default function CartPage({ items, onRemove }) {
  const total = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);

  return (
    <section style={{ padding: 20 }}>
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {items.map(item => (
            <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '80px 1fr auto auto', gap: 12, alignItems: 'center', border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
              <img src={item.image} alt={item.name} style={{ width: 80, height: 80, objectFit: 'contain' }} />
              <div>
                <div style={{ fontWeight: 600 }}>{item.name}</div>
                <div>₹{item.price.toLocaleString()}</div>
                <div>Qty: {item.qty}</div>
              </div>
              <div style={{ fontWeight: 700 }}>₹{(item.price * item.qty).toLocaleString()}</div>
              <button onClick={() => onRemove(item.id)} className="btn small">Remove</button>
            </div>
          ))}
          <div style={{ textAlign: 'right', fontSize: 18, fontWeight: 700 }}>Total: ₹{total.toLocaleString()}</div>
        </div>
      )}
    </section>
  );
}





