import { useEffect, useRef, useState } from "react";
import { Rotate3d, Utensils } from "lucide-react";
import { showsIntro } from "./Intro";
import { describe, keyOf, photo, signatureOf } from "./shared";
import { SIGNATURES, type Pizza } from "./site";
import type { View } from "./pizza/view";

const can3D = () => typeof WebGL2RenderingContext !== "undefined";
const wide = () => matchMedia("(min-width: 760px)").matches;

/** The ready picture nearest to a pizza: its own signature, else one with the same sauce. */
const still = (pizza: Pizza) => photo((signatureOf(pizza) ?? SIGNATURES.find((s) => s.pizza.sauce === pizza.sauce) ?? SIGNATURES[0]).id);

/**
 * The pizza. Wide screens draw it in 3D. Phones show a picture and load 3D only when the
 * visitor changes something, pulls a slice or asks to turn it.
 */
export function PizzaStage({ pizza, sway = false }: { pizza: Pizza; sway?: boolean }) {
  // A pizza with no ready picture (from a shared link) needs the 3D, on phones too.
  const [live, setLive] = useState(() => can3D() && (wide() || !signatureOf(pizza)));
  const [ready, setReady] = useState(false);
  const [pull, setPull] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<View | null>(null);
  const latest = useRef({ pizza, pull });
  latest.current = { pizza, pull };
  const first = useRef(keyOf(pizza));

  useEffect(() => {
    if ((pull || keyOf(pizza) !== first.current) && can3D()) setLive(true);
    view.current?.show(pizza);
    view.current?.setPull(pull);
  }, [pizza, pull]);

  useEffect(() => {
    if (!live) return;
    let gone = false;
    import("./pizza/view")
      .then(async ({ startView }) => {
        // Setting up 3D stalls a slow machine for a moment: not while the opening film is playing.
        while (!gone && document.documentElement.classList.contains("intro")) await new Promise((r) => setTimeout(r, 100));
        if (gone || !host.current) return;
        view.current = startView(host.current, latest.current.pizza, {
          sway,
          // After the film the pizza is already made; otherwise its toppings drop on.
          assemble: !showsIntro && wide(),
          onReady: () => setReady(true),
          onLost: () => setLive(false),
        });
        view.current.setPull(latest.current.pull);
      })
      .catch(() => setLive(false));
    return () => {
      gone = true;
      view.current?.dispose();
      view.current = null;
      setReady(false);
    };
  }, [live, sway]);

  return (
    <div className="stage">
      {!ready && <img src={still(pizza)} alt={`Picture of a pizza: ${describe(pizza)}`} width={900} height={900} fetchPriority="high" />}
      <div ref={host} className="stage-canvas" data-ready={ready || undefined} role={ready ? "img" : undefined} aria-label={ready ? `${describe(pizza)}. Drag to turn.` : undefined} />
      {can3D() && (
        <button type="button" className="stage-btn stage-pull" onClick={() => setPull((p) => !p)}>
          <Utensils size={16} aria-hidden />{pull ? "Put it back" : "Pull a slice"}
        </button>
      )}
      {!live && can3D() && (
        <button type="button" className="stage-btn stage-open" onClick={() => setLive(true)}><Rotate3d size={16} aria-hidden />Turn it in 3D</button>
      )}
      {ready && <p className="stage-hint" aria-hidden><Rotate3d size={14} />Drag to turn</p>}
    </div>
  );
}
