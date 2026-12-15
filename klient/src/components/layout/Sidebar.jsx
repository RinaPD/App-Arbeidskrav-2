import { useState } from "react";

function Sidebar() {
  const [items, setItems] = useState([
    "Vanskelighetsgrad",
    "Varighet",
    "Type tur",
    "Startdato",
  ]);
  const [inputValue, setInputValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function addItem(event) {
    event.preventDefault();
    const value = inputValue.trim();

    if (!value) {
      setErrorMessage("Skriv inn et element først.");
      return;
    }

    setItems((currentItems) => [...currentItems, value]);
    setInputValue("");
    setErrorMessage("");
  }

  return (
    <aside className="sidebar">
      <h3>Filtre</h3>
      <h1>Finn din neste tur</h1>

      <form onSubmit={addItem}>
        <input
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Legg til listeelement"
          aria-label="Listeelement"
        />
        <button type="submit">Legg til element</button>
      </form>

      <div id="error" role="status">
        {errorMessage || "\u00a0"}
      </div>

      <ul id="liste">
        {items.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
