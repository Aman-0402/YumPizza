import { useState, type FormEvent } from "react";
import { Minus, Plus, Send } from "lucide-react";
import { partyMessage, partyPlan, rupees, whatsappUrl } from "./logic.js";
import { openText } from "./Header";
import { href } from "./nav";
import { PizzaStage } from "./PizzaStage";
import { add, builderHref, isVeg, Mark, photo, priceOf } from "./shared";
import { PLACE, SIGNATURES, SIZES } from "./site";

function Hero() {
  const [at, setAt] = useState(0);
  const chosen = SIGNATURES[at];
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Wood-fired, and built your way</h1>
          <p>Make your pizza in 3D, put a different topping on each half, pull a slice, then send the order on WhatsApp.</p>
          <div className="actions">
            <a className="btn cheese" href={href("pizza/")}>Build your pizza</a>
            <a className="btn" href={href("menu/")}>See the menu</a>
          </div>
        </div>
        <div className="hero-pizza">
          <PizzaStage pizza={chosen.pizza} sway />
          <div className="picker">
            <div className="chips" role="group" aria-label="Show a pizza">
              {SIGNATURES.map((s, i) => <button key={s.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{s.name}</button>)}
            </div>
            <div className="picker-foot">
              <p><Mark veg={isVeg(chosen.pizza)} />{chosen.about} {SIZES.find((s) => s.id === chosen.pizza.size)!.name}, {rupees(priceOf(chosen.pizza))}</p>
              <button type="button" className="btn main small" onClick={() => add({ pizza: chosen.pizza, count: 1 })}>Add</button>
            </div>
            <a className="picker-more" href={builderHref(chosen.pizza)}>Change the toppings</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Favourites() {
  return (
    <section className="wrap section">
      <h2>What people order first</h2>
      <ul className="cards">
        {SIGNATURES.slice(0, 4).map((s) => (
          <li key={s.id}>
            <a href={builderHref(s.pizza)} aria-label={`Change the ${s.name}`}><img src={photo(s.id)} alt={`${s.name} pizza, 3D picture`} width={900} height={900} loading="lazy" /></a>
            <h3><Mark veg={isVeg(s.pizza)} />{s.name}</h3>
            <p>{s.about}</p>
            <div>
              <b>{rupees(priceOf(s.pizza))}</b>
              <button type="button" className="btn small" aria-label={`Add ${s.name}`} onClick={() => add({ pizza: s.pizza, count: 1 })}>Add</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Halves() {
  const halves = SIGNATURES.find((s) => s.id === "halves")!;
  return (
    <section className="halves">
      <div className="wrap section halves-grid">
        <div>
          <h2>Cannot agree? Split it.</h2>
          <p>Choose toppings for the left and the right half separately. Paneer for one of you, pepperoni for the other, one box.</p>
          <p>A topping on one half costs half.</p>
          <a className="btn cheese" href={builderHref(halves.pizza)}>Make a half and half</a>
        </div>
        <img src={photo("halves")} alt="Half and half pizza, 3D picture" width={900} height={900} loading="lazy" />
      </div>
    </section>
  );
}

export const STEPS = [
  ["The dough rests a day", "Flour, water, salt and a little yeast, left cold so it turns light and easy to eat."],
  ["Sauce from whole tomatoes", "Crushed by hand with basil and garlic. No ready-made paste."],
  ["About 90 seconds of fire", "A very hot wood oven puffs the rim and spots it brown."],
  ["Boxed the moment it is out", "Cut in eight, boxed and on its way while the cheese still pulls."],
];

export function Steps() {
  return (
    <section className="wrap section">
      <h2>How a Yum pizza is made</h2>
      <ol className="steps">
        {STEPS.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const APPETITES = [["Light", 2], ["Hungry", 3], ["Very hungry", 4]] as const;

/** How many large pizzas to order for a group. */
export function Party() {
  const [people, setPeople] = useState(8);
  const [slices, setSlices] = useState<number>(3);
  const [vegPeople, setVeg] = useState(4);
  const [name, setName] = useState("");
  const [day, setDay] = useState("");
  const plan = partyPlan(people, slices, vegPeople);
  const large = SIZES.find((s) => s.id === "l")!;
  const send = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl(PLACE.phone, partyMessage({ place: PLACE.name, name: name.trim(), people, day, plan })), "_blank", "noopener");
  };

  return (
    <section className="party" id="party">
      <div className="wrap section party-grid">
        <div>
          <h2>Pizza for a party?</h2>
          <p>Tell us who is coming and we work out how many large pizzas to fire.</p>
          <div className="counter">
            <span id="people">People</span>
            <div className="stepper" role="group" aria-labelledby="people">
              <button type="button" aria-label="One person less" disabled={people <= 2} onClick={() => setPeople((p) => p - 1)}><Minus size={16} aria-hidden /></button>
              <output>{people}</output>
              <button type="button" aria-label="One person more" disabled={people >= 100} onClick={() => setPeople((p) => p + 1)}><Plus size={16} aria-hidden /></button>
            </div>
          </div>
          <div className="counter">
            <span id="veg">Of them, veg only</span>
            <div className="stepper" role="group" aria-labelledby="veg">
              <button type="button" aria-label="One veg eater less" disabled={vegPeople <= 0} onClick={() => setVeg((p) => Math.max(0, Math.min(p, people) - 1))}><Minus size={16} aria-hidden /></button>
              <output>{Math.min(vegPeople, people)}</output>
              <button type="button" aria-label="One veg eater more" disabled={vegPeople >= people} onClick={() => setVeg((p) => p + 1)}><Plus size={16} aria-hidden /></button>
            </div>
          </div>
          <div className="chips" role="group" aria-label="How hungry">
            {APPETITES.map(([label, n]) => <button key={label} type="button" aria-pressed={slices === n} onClick={() => setSlices(n)}>{label}</button>)}
          </div>
        </div>

        <form className="slip" onSubmit={send}>
          <p className="slip-count" aria-live="polite"><strong>{plan.total}</strong> large {plan.total === 1 ? "pizza" : "pizzas"}</p>
          <p>{plan.veg} veg and {plan.nonVeg} non-veg, {plan.total * 8} slices. About {rupees(plan.total * large.price)} before extra toppings.</p>
          <label className="field"><span>Your name</span><input value={name} autoComplete="name" onChange={(e) => setName(e.target.value)} /></label>
          <label className="field"><span>Which day</span><input type="date" value={day} onChange={(e) => setDay(e.target.value)} /></label>
          <button type="submit" className="btn main"><Send size={18} aria-hidden />Ask on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}

export function Band() {
  return (
    <section className="band">
      <div className="wrap">
        <h2>Hungry now?</h2>
        <p>{openText()}. Order ahead and it is ready when you reach.</p>
        <a className="btn cheese" href={href("menu/")}>Order now</a>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Favourites />
      <Halves />
      <Steps />
      <Party />
      <Band />
    </>
  );
}
