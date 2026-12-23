import { useState } from "react";
import CancelIcon from "@mui/icons-material/Cancel";
import "./App.css";

function App() {
  const [items, setItems] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value);
  };

  const handleAddItem = () => {
    if (input.trim() === "") return; // Prevent adding empty items
    setItems([...items, input]);
    setInput(""); // Clear the input field after adding an item
  };

  const handleRemoveItem = (indexToRemove: number) => {
    setItems(items.filter((_, index) => index !== indexToRemove));
  };

  return (
    <>
      <section id="center">
        <div className="hero"></div>
        <p>Item List manager</p>
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Enter Items..."
        />
        <button type="button" className="counter" onClick={handleAddItem}>
          Add Item
        </button>

        <ul>
          {items.map((item, index) => (
            <>
              <li key={index}>
                {item}
                <CancelIcon
                  onClick={() => handleRemoveItem(index)}
                  color="error"
                  className="cancelIcon"
                />
              </li>
            </>
          ))}
        </ul>
      </section>
    </>
  );
}

export default App;
