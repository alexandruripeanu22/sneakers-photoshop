/*
  AICI SUNT POZELE ȘI TEXTELE.
  before = poza inițială, after = poza editată (din folderul "poze").
  Textele se schimbă din câmpurile "titlu", "text" și "tehnici".
*/
const lucrari = [
  {
    titlu: "Air Force 1 Custom: dungi recolorate",
    before: "poze/schimbare culoare inainte.png",
    after:  "poze/schimbare culoare dupa.png",
    text: "Am transformat dungile negre pictate pe pantof în roșu aprins, păstrând pielea albă neatinsă.",
    tehnici: "ajustare cromatică cu Hue/Saturation (Colorize), Blend If pentru protejarea zonelor albe, Curves pentru deschiderea tonurilor închise, măști de layer pentru corecția umbrelor."
  },
  {
    titlu: "Air Jordan 1 Travis Scott: schimbare de fundal",
    before: "poze/schimbare fundal inainte.png",
    after:  "poze/schimbare fundal dupa.png",
    text: "Am scos pantofii de pe parchet și i-am așezat pe un fundal de studio, cu umbre refăcute, ca într-o fotografie de catalog.",
    tehnici: "selecție cu Select Subject și Quick Selection, rafinarea marginilor cu Select and Mask (Refine Edge, Decontaminate Colors), fundal cu Gradient Fill, umbre create pe layere Multiply cu Gaussian Blur, corecția tentei calde cu Hue/Saturation."
  },
  {
    titlu: "Air Jordan 1 Chicago: colorway nou",
    before: "poze/schimbare culoare plus gradient inainte.jpg",
    after:  "poze/schimbare culoare plus gradinent dupa.jpg",
    text: "Am creat un colorway nou pentru un model clasic, înlocuind roșul original cu albastru.",
    tehnici: "ajustare cromatică selectivă cu Hue/Saturation pe canalul Reds, layere Solid Color în modul Multiply pentru recolorarea panourilor, măști de layer și selecții cu Quick Selection."
  },
  {
    titlu: "„Pe care le aleg?”: banner publicitar",
    before: "poze/reclama inainte.png",
    after:  "poze/reclama dupa.jpg",
    text: "Am construit o compoziție publicitară în care două perechi de sneakers apar în cercuri, deasupra mâinilor unei persoane indecise.",
    tehnici: "manipulare grafică și compoziție, forme vectoriale (Ellipse Tool), Clipping Mask pentru încadrarea imaginilor în cercuri, Free Transform pentru scalare și poziționare, Layer Style (Drop Shadow)."
  },
  {
    titlu: "Sweet Step: banner cu efect de profunzime",
    before: "poze/poza adidas banner inainte.png",
    after:  "poze/poza adidas banner dupa.jpg",
    text: "Am realizat un banner în care textul este așezat în spatele pantofilor, pentru un efect 3D folosit des în reclamele de sneakers.",
    tehnici: "forme personalizate (Custom Shape) cu contur, ordonarea layerelor pentru efectul de profunzime, Type Tool, Layer Style (Stroke, Drop Shadow), conversie de culoare din Lab în RGB."
  },
  {
    titlu: "Air Max 90: color grading cinematic",
    before: "poze/poza-corectie-inainte.jpg",
    after:  "poze/poza-corectie-dupa.jpg",
    text: "Am transformat o fotografie de interior într-o imagine de campanie, cu pantofii luminoși pe un fundal întunecat.",
    tehnici: "Smart Object și Camera Raw Filter (expunere, contrast, Highlights/Shadows, Texture, Clarity, Color Grading, Vignette, Sharpening), ajustări locale cu Curves și măști create cu Select Subject."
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
      <p class="tehnici"><em>Tehnici de prelucrare:</em> ${l.tehnici}</p>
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
