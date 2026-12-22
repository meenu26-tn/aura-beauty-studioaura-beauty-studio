import { useState } from 'react';

export default function Summary({ selected, onUpdateQty, onRemove, onClear }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  // reduce() — live total calculation (Slide 11)
  const totalPrice = selected.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) {
      setError('Please fill in your name, phone number, and preferred date.');
      return;
    }
    if (selected.length === 0) {
      setError('Please select at least one service before confirming.');
      return;
    }
    setError('');
    setConfirmed(true);
    onClear();
  }

  return (
    <section className="section" id="booking">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Booking Summary</span>
          <h2>Your Selected Services</h2>
          <p>Adjust quantities, review your live total, and confirm your request.</p>
        </div>

        <div className="summary-grid">
          {/* Selected Items List */}
          <div className="card">
            <h3>Selected Package ({selected.reduce((n, i) => n + i.qty, 0)})</h3>
            {selected.length === 0 ? (
              <p className="muted">No services selected yet. Click “+ Select” above to begin.</p>
            ) : (
              <ul className="cart-list">
                {selected.map((item) => (
                  <li key={item.id} className="cart-item">
                    <div>
                      <strong>{item.name}</strong>
                      <small>₹{item.price.toLocaleString('en-IN')} each</small>
                    </div>
                    <div className="qty-controls">
                      <button onClick={() => onUpdateQty(item.id, -1)} aria-label="Decrease">−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.id, 1)} aria-label="Increase">+</button>
                      <button className="remove-btn" onClick={() => onRemove(item.id)}>Remove</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <div className="total-row">
              <span>Total Estimate</span>
              <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          {/* Validated Booking Form */}
          <div className="card">
            {confirmed ? (
              <div className="confirmation-box">
                <h3>Booking Request Confirmed!</h3>
                <p>
                  Thank you, <strong>{name}</strong>. We have received your request for{' '}
                  <strong>{date}</strong> and will call you on <strong>{phone}</strong> shortly.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    setConfirmed(false);
                    setName('');
                    setPhone('');
                    setDate('');
                  }}
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3>Confirm Appointment</h3>
                {error && <div className="error-banner">{error}</div>}
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="form-group">
                  <label>Preferred Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-block">
                  Confirm Booking Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
