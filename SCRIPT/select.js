const lutadores = [
    { naam: "Fuji",           img: "icons/fuji.png",     model: "icons/models/fuji.png" },
    { naam: "Daniel do grau", img: "icons/daniel.png",   model: "icons/models/daniel.png" },
    { naam: "PAPETE",         img: "icons/papete.png",   model: "icons/models/papete.png" },
    { naam: "KiKi",           img: "icons/kiki.png",     model: "icons/models/kiki.png" },
    { naam: "FLAFLA",         img: "icons/flafla.png",   model: "icons/models/flafla.png" },
    { naam: "Tizil",          img: "icons/tizil.png",    model: "icons/models/tizil.png" },
    { naam: "Rachel",         img: "icons/rachel.png",   model: "icons/models/rachel.png" },
    { naam: ".....",          img: "icons/lutador8.png", model: "icons/models/lutador8.png" },
    { naam: "Pedrex",         img: null, model: null },
    { naam: ".....",          img: null, model: null },
    { naam: ".....",          img: null, model: null },
    { naam: ".....",          img: null, model: null }
];

const KOLOMMEN = 4;
const VOLGENDE_PAGINA = "vecht.html";   // troque pelo nome da sua tela de luta

const grid = document.getElementById("grid");
if (!grid) {
    throw new Error('Não achei o elemento id="grid". Coloque <section class="grid" id="grid"></section> dentro do <main> no HTML.');
}

const posities = { p1: 10, p2: 4 };
const escolhidos = { p1: null, p2: null };
let gestart = false;

function maakImg(src, alt) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.onerror = () => {
        console.warn("Imagem não encontrada:", src);
        img.remove();
    };
    return img;
}

// ---------- Cria os cartões ----------
lutadores.forEach(l => {
    const card = document.createElement("div");
    card.className = "card";
    if (l.img) card.appendChild(maakImg(l.img, l.naam));

    const naam = document.createElement("span");
    naam.className = "naam";
    naam.textContent = l.naam;
    card.appendChild(naam);

    grid.appendChild(card);
});
const cards = grid.querySelectorAll(".card");

// ---------- Modelo 2D ao lado ----------
function toonModel(speler) {
    const paneel = document.getElementById("model-" + speler);
    if (!paneel) return;
    const l = lutadores[posities[speler]];
    paneel.innerHTML = "";
    if (l.model) paneel.appendChild(maakImg(l.model, l.naam));
}

// ---------- Desenha cursores e escolhas ----------
function tekenen() {
    cards.forEach((c, i) => {
        c.classList.remove("p1", "p2");
        c.classList.toggle("klaar", i === escolhidos.p1 || i === escolhidos.p2);
    });
    cards[posities.p1].classList.add("p1");
    cards[posities.p2].classList.add("p2");
    toonModel("p1");
    toonModel("p2");
}

// ---------- Movimento ----------
function bewegen(speler, dx, dy) {
    if (gestart || escolhidos[speler] !== null) return;
    const i = posities[speler];
    const kol = (i % KOLOMMEN) + dx;
    const rij = Math.floor(i / KOLOMMEN) + dy;
    if (kol < 0 || kol >= KOLOMMEN) return;
    if (rij < 0 || rij >= lutadores.length / KOLOMMEN) return;
    posities[speler] = rij * KOLOMMEN + kol;
    tekenen();
}

// ---------- Confirmar e cancelar ----------
function bevestigen(speler) {
    if (gestart || escolhidos[speler] !== null) return;
    if (!lutadores[posities[speler]].img) return;
    escolhidos[speler] = posities[speler];
    tekenen();
    controleerKlaar();
}

function annuleren(speler) {
    if (gestart) return;
    escolhidos[speler] = null;
    tekenen();
}

function controleerKlaar() {
    if (escolhidos.p1 === null || escolhidos.p2 === null) return;
    gestart = true;
    sessionStorage.setItem("p1", JSON.stringify(lutadores[escolhidos.p1]));
    sessionStorage.setItem("p2", JSON.stringify(lutadores[escolhidos.p2]));
    setTimeout(() => { window.location.href = VOLGENDE_PAGINA; }, 1000);
}

// ---------- Teclado ----------
const toetsen = {
    ArrowLeft:  () => bewegen("p1", -1, 0),
    ArrowRight: () => bewegen("p1",  1, 0),
    ArrowUp:    () => bewegen("p1",  0, -1),
    ArrowDown:  () => bewegen("p1",  0,  1),
    Enter:      () => bevestigen("p1"),
    Backspace:  () => annuleren("p1"),
    a: () => bewegen("p2", -1, 0),
    d: () => bewegen("p2",  1, 0),
    w: () => bewegen("p2",  0, -1),
    s: () => bewegen("p2",  0,  1),
    " ": () => bevestigen("p2"),
    q: () => annuleren("p2")
};

document.addEventListener("keydown", e => {
    const toets = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (toetsen[toets]) {
        e.preventDefault();
        toetsen[toets]();
    }
});

tekenen();