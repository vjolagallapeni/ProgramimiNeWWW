import React, { useState } from "react";
import { items } from "./data.js";
import { isValid, finalPrice } from "./logic.js";

function Card({ item, quantity }) {
  return <article className="card">
    <h2>{item.title}</h2>
    <p>Çmimi për njësi: {item.amount.toFixed(2)} €</p>
    <p>Çmimi përfundimtar: {finalPrice(item, quantity).toFixed(2)} €</p>
  </article>;
}

export default function App() {
  const [raw, setRaw] = useState("1");
  const valid = isValid(raw);

  return <main>
    <h1>Kalkulatori i zbritjeve</h1>
    <label>Sasia <input type="number" step="any" value={raw} onChange={(e) => setRaw(e.target.value)} /></label>
    {valid
      ? <div className="grid">
          {items.map((item) => <Card key={item.id} item={item} quantity={Number(raw)} />)}
        </div>
      : <p className="error">Sasi e pavlefshme</p>}
  </main>;
}
