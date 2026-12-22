import { useState } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { openText } from "./Header";
import { Band, Party, Steps } from "./Home";
import { openNow, rupees } from "./logic.js";
import { href } from "./nav";
import { builderHref, isVeg, Mark, photo, priceOf } from "./shared";
import { PLACE, SIGNATURES } from "./site";

export function Gallery() {
  const [show, setShow] = useState<"all" | "veg" | "meat">("all");
  const pizzas = SIGNATURES.filter((s) => show === "all" || isVeg(s.pizza) === (show === "veg"));
  return (
    <>
      <section className="wrap section page">
        <h1>House pizzas</h1>
        <p className="lead">Tap one to see what is on it, or open it in the builder and make it yours. These are 3D pictures drawn from the same models as the builder.</p>
        <div className="chips" role="group" aria-label="Show">
          {([["all", "All"], ["veg", "Veg"], ["meat", "Non-veg"]] as const).map(([id, name]) => <button key={id} type="button" aria-pressed={show === id} onClick={() => setShow(id)}>{name}</button>)}
        </div>
        <ul className="cards gallery">
          {pizzas.map((s, i) => (
            <li key={s.id}>
              <a href={`${href("menu/")}?d=${s.id}`} aria-label={`${s.name}: see what is in it`}><img src={photo(s.id)} alt={`${s.name} pizza, 3D picture`} width={900} height={900} loading={i < 2 ? "eager" : "lazy"} /></a>
              <h2><Mark veg={isVeg(s.pizza)} />{s.name}</h2>
              <p>{s.about}</p>
              <div>
                <b>{rupees(priceOf(s.pizza))}</b>
                <a className="btn small" href={builderHref(s.pizza)}>Change it</a>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <Band />
    </>
  );
}

const FAQ = [
  ["How long does an order take?", "About 20 minutes to collect and 40 minutes for delivery. A busy evening can add a little."],
  ["Is the vegetarian food kept apart?", "This is a sample website. A real shop would say here how veg and non-veg are prepared and baked."],
  ["Can I have two different halves?", "Yes. Choose left half or right half in the builder before tapping a topping."],
  ["Which cheese do you use?", "Mozzarella. Ask on WhatsApp about anything you cannot eat."],
  ["Do I pay online?", "No. This website takes no payment."],
];

export function About() {
  return (
    <>
      <section className="wrap section page split">
        <div>
          <h1>One oven, one dough, made to order</h1>
          <p className="lead">Yum Pizza is a sample pizza shop. The dough rests for a day, the sauce is made here, and each pizza goes into the fire only after you order it.</p>
        </div>
        <img src={photo("r-margherita")} alt="A wood-fired Margherita pizza, sample photo" width={800} height={800} />
      </section>
      <Steps />
      <section className="wrap section faq">
        <h2>Questions people ask</h2>
        {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <Band />
    </>
  );
}

export function Contact() {
  return (
    <>
      <section className="wrap section page where">
        <h1>Find us</h1>
        <p className="status" data-open={openNow(PLACE.opens, PLACE.closes) || undefined}>{openText()}</p>
        <ul>
          <li><MapPin size={20} aria-hidden /><span><b>Shop</b>{PLACE.address}</span></li>
          <li><Clock size={20} aria-hidden /><span><b>Hours</b>{PLACE.hoursText}</span></li>
          <li><Phone size={20} aria-hidden /><span><b>Call</b><a href={`tel:+91${PLACE.phone}`}>+91 {PLACE.phone}</a></span></li>
        </ul>
      </section>
      <Party />
    </>
  );
}
