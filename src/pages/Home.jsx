
import React from 'react';

export default function Home({ pets }) {
  return (
    <section className="text-center p-8">
      <h1 className="text-4xl font-bold text-[#3B7A57] mb-4">Find Your Furry Friend</h1>
      <p className="mb-6">Adopt a pet today and give them a loving home!</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {pets.slice(0, 4).map(pet => (
          <div key={pet.id} className="bg-white p-4 rounded shadow">
            <img src={pet.image} alt={pet.name} className="w-full h-32 object-cover rounded" />
            <h3 className="mt-2 font-semibold">{pet.name}</h3>
            <button className="mt-2 bg-[#3B7A57] text-white px-3 py-1 rounded hover:bg-green-700">Adopt Me</button>
          </div>
        ))}
      </div>
    </section>
  );
}
