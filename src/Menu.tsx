import { useState } from "react";
import { rupees } from "./logic.js";
import { Order } from "./Order";
import { add, builderHref, isVeg, Mark, photo, priceOf } from "./shared";
import { SIDES, SIGNATURES, SIZES, type SizeId } from "./site";

export function Menu() {
  const [size, setSize] = useState<SizeId>("m");
  const [vegOnly, setVegOnly] = useState(false);
  const [said, setSaid] = useState("");
  const pizzas = SIGNATURES.filter((s) => s.id !== "halves" && (!vegOnly || isVeg(s.pizza)));
  const sides = SIDES.filter((s) => !vegOnly || s.veg);

  return (
    <div className="menu page wrap">
      <h1>Menu</h1>
      <p className="lead">Pick a size, add what you like, and send the list on WhatsApp. Pay at the counter or to the rider.</p>

      <div className="menu-bar">
        <div className="chips" role="group" aria-label="Pizza size">
          {SIZES.map((s) => <button key={s.id} type="button" aria-pressed={size === s.id} onClick={() => setSize(s.id)}>{s.name} {s.inches}&quot;</button>)}
        </div>
        <label className="check"><input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />Veg only</label>
      </div>
      <p className="sr" role="status">{said}</p>

      <h2>Pizzas</h2>
      <ul className="items">
        {pizzas.map((s) => {
          const pizza = { ...s.pizza, size };
          return (
            <li key={s.id}>
              <img src={photo(s.id)} alt="" width={900} height={900} loading="lazy" />
              <div>
                <h3><Mark veg={isVeg(pizza)} />{s.name}</h3>
                <p>{s.about}</p>
                <p><a href={builderHref(pizza)} aria-label={`Change it: ${s.name}`}>Change it</a></p>
              </div>
              <div className="buy">
                <b>{rupees(priceOf(pizza))}</b>
                <button type="button" className="btn small main" aria-label={`Add ${s.name}`} onClick={() => { add({ pizza, count: 1 }); setSaid(`${s.name} added`); }}>Add</button>
              </div>
            </li>
          );
        })}
      </ul>

      <h2>Sides and drinks</h2>
      <ul className="sidelist">
        {sides.map((s) => (
          <li key={s.id}>
            <div>
              <h3><Mark veg={s.veg} />{s.name}</h3>
              <p>{s.unit}</p>
            </div>
            <b>{rupees(s.price)}</b>
            <button type="button" className="btn small" aria-label={`Add ${s.name}`} onClick={() => { add({ side: s.id, count: 1 }); setSaid(`${s.name} added`); }}>Add</button>
          </li>
        ))}
      </ul>

      <Order />
    </div>
  );
}
