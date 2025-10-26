
import React, { useState } from 'react';

export default function AddPet({ addPet }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addPet({ name, type, image });
    setName(''); setType(''); setImage('');
  };

  return (
    <section className="p-8">
      <h2 className="text-3xl font-bold mb-4 text-[#3B7A57]">Add a New Pet</h2>
      <form onSubmit={handleSubmit} className="grid gap-4 max-w-md">
        <input className="p-2 border rounded" placeholder="Pet Name" value={name} onChange={e => setName(e.target.value)} />
        <input className="p-2 border rounded" placeholder="Pet Type" value={type} onChange={e => setType(e.target.value)} />
        <input className="p-2 border rounded" placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} />
        <button type="submit" className="bg-[#3B7A57] text-white px-3 py-2 rounded hover:bg-green-700">Add Pet</button>
      </form>
    </section>
  );
}
