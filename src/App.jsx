// ITCS333 A7 starter — root component.
// Build your app here (or split into components in src/components/).
// The API base is /api/items (mocked in tests and in dev via src/mocks).

import { useState, useEffect } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function loadItems() {
      try {
        const res = await fetch('/api/items');
        if (!res.ok) {
          setError(true);
        } else {
          const data = await res.json();
          setItems(data);
        }
      } catch {
        setError(true);
      }
      setLoading(false);
    }
    loadItems();
  }, []);

  function addItem(item) {
    setItems([...items, item]);
  }

  return (
    <div>
      <h1>Items</h1>
      {/* TODO: list view, detail view, add-form, loading & error states */}
      {loading && <p>Loading...</p>}
      {error && <p>Error: failed to load items</p>}
      {selected ? (
        <ItemDetail item={selected} onBack={() => setSelected(null)} />
      ) : (
        <ItemList items={items} onSelect={setSelected} />
      )}
      <AddItemForm onAdd={addItem} />
    </div>
  );
}