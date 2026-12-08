/*
  AICI SUNT POZELE ȘI TEXTELE.
  before = poza inițială, after = poza editată (din folderul "poze").
  Dacă vrei să schimbi un text, modifici doar câmpul "text" de mai jos.
*/
const lucrari = [
  {
    titlu: "Schimbarea culorii",
    before: "poze/schimbare culoare inainte.png",
    after:  "poze/schimbare culoare dupa.png",
    text: "Am transformat accentele negre de pe o pereche de Air Force 1 custom în roșu aprins. Am selectat zonele colorate cu Select > Color Range, apoi am aplicat un strat de ajustare Hue/Saturation cu opțiunea Colorize, ca să schimb nuanța fără să pierd textura pensulației. Talpa și pielea albă au rămas neatinse datorită măștii de strat."
  },
  {
    titlu: "Schimbarea fundalului",
    before: "poze/schimbare fundal inainte.png",
    after:  "poze/schimbare fundal dupa.png",
    text: "Am scos perechea de Air Jordan 1 de pe parchetul din lemn și am pus-o pe un fundal deschis, curat, potrivit pentru un magazin online. Am decupat produsul cu Object Selection și Select and Mask, am rafinat marginile la șireturi, apoi am adăugat o umbră moale sub încălțăminte ca să nu pară că plutește."
  },
  {
    titlu: "Culoare nouă și gradient",
    before: "poze/schimbare culoare plus gradient inainte.jpg",
    after:  "poze/schimbare culoare plus gradinent dupa.jpg",
    text: "Am creat o variantă nouă de culoare pentru un Air Jordan 1 \"Chicago\": părțile roșii au devenit albastre printr-un strat Hue/Saturation aplicat doar pe zonele selectate. Pe panoul din mijloc am adăugat un gradient de la negru la alb cu Gradient Tool pe o mască, pentru un efect de degradeu care nu există pe modelul original."
  },
  {
    titlu: "Corecție de lumină și culoare",
    before: "poze/poza-corectie-inainte.jpg",
    after:  "poze/poza-corectie-dupa.jpg",
    text: "Fotografia inițială era ștearsă și fără contrast. Am folosit Curves și Levels ca să întunec umbrele și să scot în evidență pantofii albi, am mărit saturația luminii calde din fundal cu Vibrance și am adăugat o vignetă discretă care atrage privirea spre produs."
  },
  {
    titlu: "Reclamă cu produse",
    before: "poze/reclama inainte.png",
    after:  "poze/reclama dupa.jpg",
    text: "Am transformat o fotografie simplă într-o reclamă de tip \"pe care să le aleg?\". Am adăugat deasupra mâinilor două perechi de sneakers decupate în cercuri albe, cu umbră (Drop Shadow) pentru adâncime. Cu Liquify am mărit ușor ochii persoanei, ca expresia de indecizie să fie mai expresivă."
  },
  {
    titlu: "Banner publicitar",
    before: "poze/poza adidas banner inainte.png",
    after:  "poze/poza adidas banner dupa.jpg",
    text: "Pornind de la o poză de catalog cu fundal alb, am creat bannerul de campanie \"Sweet Step\". Am pus un fundal roz în ton cu încălțămintea, am conturat produsul cu o formă albă cu margine roșie și am adăugat titlul cu text mare, contur și umbră, așezat în spatele pantofilor pentru un efect 3D."
  }
];

// Construiește automat lucrările din lista de mai sus
const lista = document.getElementById("lista");

lucrari.forEach((l, i) => {
  const item = document.createElement("article");
  item.className = "lucrare";
  item.innerHTML = `
    <div class="media">
      <div class="compare">
        <img class="before" src="${l.before}" alt="${l.titlu} - înainte">
        <img class="after" src="${l.after}" alt="${l.titlu} - după">
        <span class="label before-lbl">Înainte</span>
        <span class="label after-lbl">După</span>
        <input type="range" min="0" max="100" value="50" aria-label="Compară înainte și după pentru ${l.titlu}">
        <div class="divider"></div>
        <div class="handle">&#8249;&#8250;</div>
      </div>
    </div>
    <div class="info">
      <span class="nr">Lucrarea ${String(i + 1).padStart(2, "0")}</span>
      <h3>${l.titlu}</h3>
      <p>${l.text}</p>
    </div>
  `;
  lista.appendChild(item);

  const compare = item.querySelector(".compare");
  const range = item.querySelector("input");
  const after = item.querySelector(".after");

  // Cadrul ia forma pozei editate (pătrată, verticală sau orizontală)
  const setRatio = () => {
    if (after.naturalWidth) {
      compare.style.setProperty("--ar", after.naturalWidth / after.naturalHeight);
    }
  };
  if (after.complete) setRatio(); else after.addEventListener("load", setRatio);

  // Mută linia de despărțire când tragi de slider
  range.addEventListener("input", () => {
    compare.style.setProperty("--pos", range.value + "%");
  });
});
