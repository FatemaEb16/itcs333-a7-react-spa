import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();

        if (name.trim() === '') {
            setMessage('Name is required');
            return;
        }

        const res = await fetch('/api/items', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: name, price: 0 })
        });
        const newItem = await res.json();

        onAdd(newItem);
        setName('');
        setMessage('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            <button type="submit">Add</button>
            {message && <p>{message}</p>}
        </form>
    );
}