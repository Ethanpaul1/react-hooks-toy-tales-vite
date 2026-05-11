import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

// Main App component - manages state for all toys and form visibility
// Responsible for fetching toys from backend and handling CRUD operations
function App() {
  const [showForm, setShowForm] = useState(false); // Controls visibility of toy form
  const [toys, setToys] = useState([]); // Stores array of toy objects from backend

  // Fetch all toys from backend on component mount
  // This effect runs only once when the component loads (empty dependency array)
  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((response) => response.json())
      .then((data) => setToys(data))
      .catch((error) => console.error("Error fetching toys:", error));
  }, []);

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  // Handler to add a new toy to the state
  function handleAddToy(newToy) {
    setToys([...toys, newToy]);
    setShowForm(false);
  }

  // Handler to delete a toy from the state
  function handleDeleteToy(id) {
    setToys(toys.filter((toy) => toy.id !== id));
  }

  // Handler to update likes for a toy
  function handleUpdateToyLikes(updatedToy) {
    setToys(toys.map((toy) => (toy.id === updatedToy.id ? updatedToy : toy)));
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer
        toys={toys}
        onDeleteToy={handleDeleteToy}
        onUpdateToyLikes={handleUpdateToyLikes}
      />
    </>
  );
}

export default App;
