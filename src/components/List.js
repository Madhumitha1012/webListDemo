"use client";

import { useState } from "react";

export default function ListComponent() {
  const [listItems, setListItems] = useState([
    "Apple",
    "Orange",
    "Strawberry",
  ]);

  const [text, setText] = useState("");

  function addToList() {
    if (!text.trim()) return;

    setListItems([...listItems, text]);
    setText("");
  }

  function deleteFromList(index) {
    setListItems(listItems.filter((_, i) => i !== index));
  }

  return (
    <div className="list-container">
      <h2>My List App</h2>

      <div className="input-section">
        <input
          type="text"
          value={text}
          placeholder="Enter an item..."
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addToList}>
          Add
        </button>
      </div>

      <ul className="item-list">
        {listItems.map((item, index) => (
          <li key={index}>
            <span>{item}</span>

            <button
              className="delete-btn"
              onClick={() => deleteFromList(index)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}