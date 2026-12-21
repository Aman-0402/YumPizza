// Dev only, not part of the build. Draws the house pizzas: run `npm run dev`, then in the browser
// console `(await import("/src/pizza/stills.ts")).shoot()` returns [file name, webp data URL] pairs
// for public/photos/.
import { Vector3 } from "three";
import { SIGNATURES } from "../site";
import { buildPeel, buildPizza, disposePizza, SCALE } from "./build";
import { makeStudio } from "./view";

export function shoot() {
  const studio = makeStudio(true);
  studio.renderer.setPixelRatio(1);
  studio.renderer.setSize(900, 900, false);
  studio.scene.add(buildPeel());
  const out: [string, string][] = [];
  for (const { id, pizza } of SIGNATURES) {
    const group = buildPizza(pizza);
    group.scale.setScalar(SCALE[pizza.size]);
    studio.scene.add(group);
    studio.look(studio.fit(2.38), new Vector3(-0.12, 0, -0.15));
    studio.renderer.render(studio.scene, studio.camera);
    out.push([id, studio.renderer.domElement.toDataURL("image/webp", 0.86)]);
    disposePizza(group);
  }
  studio.dispose();
  return out;
}
