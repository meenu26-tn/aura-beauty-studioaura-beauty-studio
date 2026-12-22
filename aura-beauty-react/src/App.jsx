import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import ServiceList from './components/ServiceList.jsx';
import Reviews from './components/Reviews.jsx';
import Summary from './components/Summary.jsx';
import Footer from './components/Footer.jsx';
import { servicesData, categories, reviewsData } from './data/appData.js';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selected, setSelected] = useState([]);

  function handleAddItem(item) {
    setSelected((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function handleUpdateQty(id, delta) {
    setSelected((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }

  function handleRemove(id) {
    setSelected((prev) => prev.filter((i) => i.id !== id));
  }

  const selectedCount = selected.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="app">
      <Navbar selectedCount={selectedCount} />
      <Hero />
      <About />
      <ServiceList
        services={servicesData}
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onAddItem={handleAddItem}
      />
      <Reviews reviews={reviewsData} />
      <Summary
        selected={selected}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setSelected([])}
      />
      <Footer />
    </div>
  );
}
