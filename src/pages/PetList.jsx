
import React from 'react';

export default function PetList({ pets }) {
  return (
    <section className="p-8">
      <h2 className="text-3xl font-bold mb-4 text-[#3B7A57]">All Adoptable Pets</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {pets.map(pet => (
          <div key={pet.id} className="bg-white p-4 rounded shadow">
            <img src={pet.image} alt={pet.name} className="w-full h-32 object-cover rounded" />
            <h3 className="mt-2 font-semibold">{pet.name}</h3>
            <p>{pet.type}</p>
            <button className="mt-2 bg-[#3B7A57] text-white px-3 py-1 rounded hover:bg-green-700">Adopt Me</button>
          </div>
        ))}
      </div>
    </section>
  );
}
