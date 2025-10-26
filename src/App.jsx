import React, { useState } from "react";

function App() {
  const [pets, setPets] = useState([
    { id: 1, name: "Buddy", type: "Dog", age: "2 years", location: "Mumbai", description: "Friendly and playful", image: "" },
    { id: 2, name: "Mittens", type: "Cat", age: "1 year", location: "Delhi", description: "Calm and cuddly", image: "" },
  ]);

  const [newPet, setNewPet] = useState({
    name: "",
    type: "",
    age: "",
    location: "",
    description: "",
    image: ""
  });

  const addPet = (e) => {
    e.preventDefault();
    if (!newPet.name || !newPet.type) return alert("Please fill at least Name and Type");
    setPets([...pets, { ...newPet, id: pets.length + 1 }]);
    setNewPet({ name: "", type: "", age: "", location: "", description: "", image: "" });
  };

  const handleChange = (e) => {
    setNewPet({ ...newPet, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen p-8 bg-[#A8D5BA] font-sans">
      <h1 className="text-4xl font-bold text-[#3B7A57] mb-6">Pet Adoption Finder</h1>

      {/* Add Pet Form */}
      <form className="mb-8 p-4 bg-white rounded shadow" onSubmit={addPet}>
        <h2 className="text-2xl font-semibold mb-4">Add a New Pet</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="name" placeholder="Name" value={newPet.name} onChange={handleChange} className="border p-2 rounded" />
          <input type="text" name="type" placeholder="Type (Dog/Cat)" value={newPet.type} onChange={handleChange} className="border p-2 rounded" />
          <input type="text" name="age" placeholder="Age" value={newPet.age} onChange={handleChange} className="border p-2 rounded" />
          <input type="text" name="location" placeholder="Location" value={newPet.location} onChange={handleChange} className="border p-2 rounded" />
          <input type="text" name="description" placeholder="Description" value={newPet.description} onChange={handleChange} className="border p-2 rounded col-span-2" />
          <input type="text" name="image" placeholder="Image URL (optional)" value={newPet.image} onChange={handleChange} className="border p-2 rounded col-span-2" />
        </div>
        <button type="submit" className="mt-4 bg-green-600 text-white px-4 py-2 rounded">Add Pet</button>
      </form>

      {/* Pet List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <div key={pet.id} className="bg-white p-4 rounded shadow">
            {pet.image && <img src={pet.image} alt={pet.name} className="w-full h-48 object-cover rounded mb-2" />}
            <h3 className="text-xl font-semibold">{pet.name} <span className="text-gray-500">• {pet.type}</span></h3>
            <p><strong>Age:</strong> {pet.age} • <strong>Location:</strong> {pet.location}</p>
            <p>{pet.description}</p>
            <div className="mt-2 flex gap-2">
              <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => alert(`Contact request sent for ${pet.name}`)}>Adopt Me</button>
              <button className="border border-green-600 text-green-600 px-3 py-1 rounded" onClick={() => {navigator.clipboard.writeText(window.location.href + `#pet-${pet.id}`); alert("Link copied!")}}>Share</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
