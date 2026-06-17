// =====================================
// ECOSSISTEMA DINÂMICO — DIORAMA 2D
// =====================================

import { getAlbum } from "./album.js";

// =====================================
// NORMALIZAR BIOMA
// =====================================

function normalizarBioma(nome) {
    const valor = String(nome || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

    const mapa = {
        amazonia: "Amazônia",
        cerrado: "Cerrado",
        pantanal: "Pantanal",
        caatinga: "Caatinga",
        "mata atlantica": "Mata Atlântica",
        pampa: "Pampa"
    };

    return mapa[valor] || null;
}

// =====================================
// CONFIG BIOMAS
// =====================================

const BIOMAS = {
    "Amazônia": {
        emoji: "🌳",
        classe: "bioma-amazonia",
        descricao: "Floresta densa e úmida",
        // elementos de cenário que serão criados como divs reais
        cenario: {
            elementos: [
                { tipo: "arvore-grande", x: 5,  y: 20 },
                { tipo: "arvore-grande", x: 18, y: 15 },
                { tipo: "arvore-grande", x: 72, y: 18 },
                { tipo: "arvore-grande", x: 85, y: 12 },
                { tipo: "arvore-media", x: 35, y: 25 },
                { tipo: "arvore-media", x: 58, y: 22 },
                { tipo: "rio",          x: 30, y: 62 },
                { tipo: "folhagem",     x: 45, y: 35 },
                { tipo: "folhagem",     x: 10, y: 40 },
                { tipo: "folhagem",     x: 90, y: 38 },
            ]
        },
        // zonas onde animais podem aparecer (% top, % left range)
        zonas: [
            { topo: [28, 45], lado: [5, 95] },   // copa das árvores
            { topo: [55, 72], lado: [5, 28] },   // margem esquerda do rio
            { topo: [55, 72], lado: [62, 95] },  // margem direita do rio
        ]
    },
    "Cerrado": {
        emoji: "🌾",
        classe: "bioma-cerrado",
        descricao: "Vegetação baixa e seca",
        cenario: {
            elementos: [
                { tipo: "arvore-seca",  x: 10, y: 30 },
                { tipo: "arvore-seca",  x: 30, y: 25 },
                { tipo: "arvore-seca",  x: 60, y: 28 },
                { tipo: "arvore-seca",  x: 80, y: 32 },
                { tipo: "capim",        x: 20, y: 60 },
                { tipo: "capim",        x: 45, y: 65 },
                { tipo: "capim",        x: 70, y: 58 },
                { tipo: "pedra",        x: 50, y: 70 },
                { tipo: "pedra",        x: 15, y: 75 },
            ]
        },
        zonas: [
            { topo: [50, 75], lado: [5, 95] },
            { topo: [30, 50], lado: [5, 45] },
            { topo: [30, 50], lado: [55, 95] },
        ]
    },
    "Pantanal": {
        emoji: "🐊",
        classe: "bioma-pantanal",
        descricao: "Áreas alagadas e rios",
        cenario: {
            elementos: [
                { tipo: "agua-parada",  x: 0,  y: 55 },
                { tipo: "planta-aquatica", x: 15, y: 62 },
                { tipo: "planta-aquatica", x: 50, y: 58 },
                { tipo: "planta-aquatica", x: 80, y: 64 },
                { tipo: "arvore-pantanal", x: 5,  y: 20 },
                { tipo: "arvore-pantanal", x: 88, y: 25 },
                { tipo: "junco",        x: 25, y: 55 },
                { tipo: "junco",        x: 65, y: 52 },
                { tipo: "reflexo",      x: 40, y: 68 },
            ]
        },
        zonas: [
            { topo: [55, 78], lado: [5, 95] },  // água
            { topo: [30, 52], lado: [5, 20] },  // margem esquerda
            { topo: [30, 52], lado: [80, 95] }, // margem direita
        ]
    },
    "Caatinga": {
        emoji: "🌵",
        classe: "bioma-caatinga",
        descricao: "Ambiente seco e árido",
        cenario: {
            elementos: [
                { tipo: "cacto-grande", x: 10, y: 25 },
                { tipo: "cacto-grande", x: 75, y: 22 },
                { tipo: "cacto-medio",  x: 40, y: 35 },
                { tipo: "cacto-medio",  x: 90, y: 38 },
                { tipo: "pedra-seca",   x: 20, y: 65 },
                { tipo: "pedra-seca",   x: 55, y: 70 },
                { tipo: "pedra-seca",   x: 85, y: 68 },
                { tipo: "galho-seco",   x: 30, y: 55 },
                { tipo: "galho-seco",   x: 65, y: 50 },
            ]
        },
        zonas: [
            { topo: [55, 80], lado: [5, 95] },
            { topo: [35, 55], lado: [20, 60] },
        ]
    },
    "Mata Atlântica": {
        emoji: "🌿",
        classe: "bioma-mata",
        descricao: "Floresta úmida e vibrante",
        cenario: {
            elementos: [
                { tipo: "arvore-mata",  x: 0,  y: 10 },
                { tipo: "arvore-mata",  x: 20, y: 8  },
                { tipo: "arvore-mata",  x: 65, y: 12 },
                { tipo: "arvore-mata",  x: 88, y: 8  },
                { tipo: "sub-bosque",   x: 30, y: 40 },
                { tipo: "sub-bosque",   x: 55, y: 38 },
                { tipo: "musgo",        x: 15, y: 58 },
                { tipo: "musgo",        x: 45, y: 62 },
                { tipo: "musgo",        x: 78, y: 55 },
                { tipo: "folhagem",     x: 50, y: 25 },
            ]
        },
        zonas: [
            { topo: [20, 40], lado: [5, 95] },
            { topo: [50, 75], lado: [5, 95] },
        ]
    },
    "Pampa": {
        emoji: "🐃",
        classe: "bioma-pampa",
        descricao: "Campos abertos",
        cenario: {
            elementos: [
                { tipo: "capim-pampa",  x: 10, y: 60 },
                { tipo: "capim-pampa",  x: 30, y: 62 },
                { tipo: "capim-pampa",  x: 55, y: 58 },
                { tipo: "capim-pampa",  x: 75, y: 63 },
                { tipo: "arvore-pampa", x: 5,  y: 30 },
                { tipo: "arvore-pampa", x: 90, y: 28 },
                { tipo: "pedra-pampa",  x: 45, y: 72 },
                { tipo: "horizonte",    x: 0,  y: 50 },
            ]
        },
        zonas: [
            { topo: [50, 78], lado: [5, 95] },
            { topo: [35, 50], lado: [15, 85] },
        ]
    }
};

// =====================================
// EXTRAIR BIOMA
// =====================================

function extrairBioma(animal) {
    const bioma =
        animal?.bioma_principal ||
        animal?.biomas?.[0] ||
        null;

    const normalizado = normalizarBioma(bioma);

    console.log(
        "ANIMAL:", animal?.nome_popular,
        "| BIOMA:", bioma,
        "| NORM:", normalizado
    );

    return normalizado;
}

// =====================================
// CRIAR ELEMENTOS DE CENÁRIO
// =====================================

// Mapeia tipo de elemento → HTML/SVG do elemento visual
function criarElementoCenario(tipo, x, y) {
    const el = document.createElement("div");
    el.className = `eco-elem eco-elem-${tipo}`;
    el.style.left = `${x}%`;
    el.style.top = `${y}%`;
    el.setAttribute("aria-hidden", "true");

    // cada tipo tem seu SVG inline simples
    const svgs = {
        // ── AMAZÔNIA ──
        "arvore-grande": `<svg viewBox="0 0 40 80" width="40" height="80">
            <rect x="17" y="50" width="6" height="30" fill="#5D3A1A" rx="2"/>
            <ellipse cx="20" cy="32" rx="18" ry="22" fill="#1B5E20"/>
            <ellipse cx="20" cy="22" rx="13" ry="16" fill="#2E7D32"/>
            <ellipse cx="20" cy="14" rx="9" ry="11" fill="#388E3C"/>
        </svg>`,

        "arvore-media": `<svg viewBox="0 0 30 60" width="30" height="60">
            <rect x="13" y="38" width="4" height="22" fill="#4E342E" rx="1"/>
            <ellipse cx="15" cy="25" rx="13" ry="16" fill="#1B5E20"/>
            <ellipse cx="15" cy="16" rx="9" ry="11" fill="#2E7D32"/>
        </svg>`,

        "rio": `<div class="eco-rio"></div>`,

        "folhagem": `<svg viewBox="0 0 50 20" width="50" height="20">
            <ellipse cx="12" cy="12" rx="10" ry="8" fill="#1A6B2C" opacity=".85"/>
            <ellipse cx="28" cy="10" rx="12" ry="9" fill="#1E7B31" opacity=".9"/>
            <ellipse cx="42" cy="13" rx="8" ry="7" fill="#156124" opacity=".8"/>
        </svg>`,

        // ── CERRADO ──
        "arvore-seca": `<svg viewBox="0 0 36 70" width="36" height="70">
            <rect x="15" y="40" width="5" height="30" fill="#6D4C41" rx="2"/>
            <line x1="18" y1="40" x2="5"  y2="22" stroke="#6D4C41" stroke-width="3" stroke-linecap="round"/>
            <line x1="18" y1="40" x2="31" y2="24" stroke="#6D4C41" stroke-width="3" stroke-linecap="round"/>
            <line x1="18" y1="30" x2="8"  y2="15" stroke="#6D4C41" stroke-width="2" stroke-linecap="round"/>
            <line x1="18" y1="30" x2="28" y2="16" stroke="#6D4C41" stroke-width="2" stroke-linecap="round"/>
            <ellipse cx="6"  cy="20" rx="5" ry="4" fill="#558B2F" opacity=".7"/>
            <ellipse cx="30" cy="22" rx="5" ry="4" fill="#558B2F" opacity=".7"/>
            <ellipse cx="9"  cy="13" rx="4" ry="3" fill="#689F38" opacity=".6"/>
            <ellipse cx="28" cy="14" rx="4" ry="3" fill="#689F38" opacity=".6"/>
        </svg>`,

        "capim": `<svg viewBox="0 0 30 25" width="30" height="25">
            <line x1="5"  y1="25" x2="3"  y2="5"  stroke="#8BC34A" stroke-width="2" stroke-linecap="round"/>
            <line x1="10" y1="25" x2="8"  y2="8"  stroke="#9CCC65" stroke-width="2" stroke-linecap="round"/>
            <line x1="15" y1="25" x2="16" y2="4"  stroke="#8BC34A" stroke-width="2" stroke-linecap="round"/>
            <line x1="20" y1="25" x2="22" y2="7"  stroke="#9CCC65" stroke-width="2" stroke-linecap="round"/>
            <line x1="25" y1="25" x2="26" y2="10" stroke="#7CB342" stroke-width="2" stroke-linecap="round"/>
        </svg>`,

        "pedra": `<svg viewBox="0 0 30 18" width="30" height="18">
            <ellipse cx="15" cy="12" rx="14" ry="8" fill="#78909C"/>
            <ellipse cx="13" cy="10" rx="10" ry="6" fill="#90A4AE"/>
        </svg>`,

        // ── PANTANAL ──
        "agua-parada": `<div class="eco-agua-parada"></div>`,

        "planta-aquatica": `<svg viewBox="0 0 28 22" width="28" height="22">
            <ellipse cx="14" cy="16" rx="12" ry="5" fill="#1B5E20" opacity=".8"/>
            <ellipse cx="14" cy="14" rx="8"  rx="8" ry="3" fill="#2E7D32" opacity=".7"/>
            <circle  cx="14" cy="12" r="3"   fill="#F9A825" opacity=".6"/>
        </svg>`,

        "arvore-pantanal": `<svg viewBox="0 0 32 75" width="32" height="75">
            <rect x="14" y="45" width="4" height="30" fill="#4E342E" rx="1"/>
            <ellipse cx="16" cy="30" rx="14" ry="18" fill="#1B5E20"/>
            <ellipse cx="16" cy="20" rx="10" ry="13" fill="#2E7D32"/>
        </svg>`,

        "junco": `<svg viewBox="0 0 16 40" width="16" height="40">
            <line x1="4"  y1="40" x2="4"  y2="5"  stroke="#558B2F" stroke-width="2"/>
            <line x1="9"  y1="40" x2="9"  y2="8"  stroke="#689F38" stroke-width="2"/>
            <line x1="13" y1="40" x2="13" y2="12" stroke="#558B2F" stroke-width="1.5"/>
            <ellipse cx="4"  cy="5"  rx="2" ry="4" fill="#795548"/>
            <ellipse cx="9"  cy="8"  rx="2" ry="4" fill="#6D4C41"/>
            <ellipse cx="13" cy="12" rx="1.5" ry="3" fill="#795548"/>
        </svg>`,

        "reflexo": `<div class="eco-reflexo"></div>`,

        // ── CAATINGA ──
        "cacto-grande": `<svg viewBox="0 0 30 70" width="30" height="70">
            <rect x="12" y="20" width="6" height="50" fill="#558B2F" rx="3"/>
            <rect x="1"  y="35" width="11" height="5"  fill="#558B2F" rx="2"/>
            <rect x="1"  y="20" width="5"  height="18" fill="#558B2F" rx="2"/>
            <rect x="18" y="30" width="11" height="5"  fill="#558B2F" rx="2"/>
            <rect x="24" y="16" width="5"  height="18" fill="#558B2F" rx="2"/>
            <line x1="15" y1="28" x2="15" y2="65" stroke="#8BC34A" stroke-width="1" stroke-dasharray="3,4" opacity=".4"/>
        </svg>`,

        "cacto-medio": `<svg viewBox="0 0 20 45" width="20" height="45">
            <rect x="8" y="15" width="4" height="30" fill="#689F38" rx="2"/>
            <rect x="1" y="22" width="7" height="3"  fill="#689F38" rx="1"/>
            <rect x="1" y="14" width="3" height="11" fill="#689F38" rx="1"/>
            <rect x="12" y="25" width="7" height="3" fill="#689F38" rx="1"/>
            <rect x="16" y="17" width="3" height="11" fill="#689F38" rx="1"/>
        </svg>`,

        "pedra-seca": `<svg viewBox="0 0 36 20" width="36" height="20">
            <ellipse cx="18" cy="14" rx="17" ry="8" fill="#A1887F"/>
            <ellipse cx="15" cy="11" rx="12" ry="6" fill="#BCAAA4"/>
        </svg>`,

        "galho-seco": `<svg viewBox="0 0 40 30" width="40" height="30">
            <line x1="2"  y1="28" x2="20" y2="8"  stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
            <line x1="20" y1="8"  x2="35" y2="5"  stroke="#8D6E63" stroke-width="2" stroke-linecap="round"/>
            <line x1="20" y1="8"  x2="30" y2="18" stroke="#8D6E63" stroke-width="2" stroke-linecap="round"/>
            <line x1="20" y1="8"  x2="10" y2="2"  stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`,

        // ── MATA ATLÂNTICA ──
        "arvore-mata": `<svg viewBox="0 0 44 90" width="44" height="90">
            <rect x="19" y="55" width="6" height="35" fill="#3E2723" rx="2"/>
            <ellipse cx="22" cy="38" rx="20" ry="25" fill="#1B5E20"/>
            <ellipse cx="22" cy="26" rx="15" ry="18" fill="#2E7D32"/>
            <ellipse cx="22" cy="16" rx="10" ry="13" fill="#388E3C"/>
            <ellipse cx="22" cy="8"  rx="6"  ry="8"  fill="#43A047"/>
        </svg>`,

        "sub-bosque": `<svg viewBox="0 0 42 30" width="42" height="30">
            <ellipse cx="10" cy="20" rx="9"  ry="12" fill="#1A6B2C" opacity=".85"/>
            <ellipse cx="22" cy="18" rx="11" ry="14" fill="#256B2E" opacity=".9"/>
            <ellipse cx="34" cy="21" rx="8"  ry="11" fill="#1B5E20" opacity=".8"/>
        </svg>`,

        "musgo": `<svg viewBox="0 0 38 14" width="38" height="14">
            <ellipse cx="19" cy="9" rx="18" ry="7" fill="#2E7D32" opacity=".6"/>
            <ellipse cx="19" cy="7" rx="14" ry="5" fill="#388E3C" opacity=".5"/>
        </svg>`,

        // ── PAMPA ──
        "capim-pampa": `<svg viewBox="0 0 24 30" width="24" height="30">
            <line x1="4"  y1="30" x2="2"  y2="6"  stroke="#AED581" stroke-width="2" stroke-linecap="round"/>
            <line x1="9"  y1="30" x2="7"  y2="4"  stroke="#C5E1A5" stroke-width="2" stroke-linecap="round"/>
            <line x1="14" y1="30" x2="15" y2="5"  stroke="#AED581" stroke-width="2" stroke-linecap="round"/>
            <line x1="19" y1="30" x2="20" y2="8"  stroke="#C5E1A5" stroke-width="2" stroke-linecap="round"/>
        </svg>`,

        "arvore-pampa": `<svg viewBox="0 0 28 58" width="28" height="58">
            <rect x="12" y="35" width="4" height="23" fill="#5D4037" rx="1"/>
            <ellipse cx="14" cy="24" rx="12" ry="14" fill="#558B2F"/>
            <ellipse cx="14" cy="15" rx="8"  ry="10" fill="#689F38"/>
        </svg>`,

        "pedra-pampa": `<svg viewBox="0 0 28 14" width="28" height="14">
            <ellipse cx="14" cy="10" rx="13" ry="6" fill="#90A4AE"/>
            <ellipse cx="12" cy="8"  rx="9"  ry="4" fill="#B0BEC5"/>
        </svg>`,

        "horizonte": `<div class="eco-horizonte"></div>`,
    };

    // usa innerHTML para injetar SVG ou div especial
    if (svgs[tipo]) {
        el.innerHTML = svgs[tipo];
    }

    return el;
}

// =====================================
// POSICIONAR ANIMAL EM ZONA
// =====================================

function posicionarAnimal(animal, index, bioma, totalAnimais) {
    const infoBioma = BIOMAS[bioma];
    const zonas = infoBioma?.zonas || [{ topo: [55, 78], lado: [10, 90] }];

    // distribui animais ciclicamente pelas zonas
    const zona = zonas[index % zonas.length];

    const top  = zona.topo[0] + Math.random() * (zona.topo[1] - zona.topo[0]);
    const left = zona.lado[0] + Math.random() * (zona.lado[1] - zona.lado[0]);

    return { top, left };
}

// =====================================
// RENDER ECOSSISTEMA (MULTIBIOMA)
// =====================================

export function renderEcossistema() {

    const container = document.getElementById("ecosistemaContainer");

    if (!container) {
        console.error("ecosistemaContainer não encontrado");
        return;
    }

    const album = getAlbum();

    if (!Array.isArray(album)) {
        console.error("ALBUM CORROMPIDO:", album);
        return;
    }

    console.log("ALBUM:", album);

    // =====================================
    // AGRUPAR POR BIOMA
    // =====================================

    const animaisPorBioma = {};

    album.forEach(animal => {
        const bioma = extrairBioma(animal);
        if (!bioma) return;
        if (!animaisPorBioma[bioma]) animaisPorBioma[bioma] = [];
        animaisPorBioma[bioma].push(animal);
    });

    console.log("AGRUPAMENTO:", animaisPorBioma);

    if (Object.keys(animaisPorBioma).length === 0) {
        container.innerHTML = `
            <div class="eco-vazio">
                <span>🌿</span>
                <p>Identifique animais para populá‑lo ecossistema</p>
            </div>
        `;
        return;
    }

    container.innerHTML = "";

    // =====================================
    // RENDER DE CADA BIOMA
    // =====================================

    Object.entries(animaisPorBioma).forEach(([bioma, animais]) => {

        const infoBioma = BIOMAS[bioma] || {
            emoji: "🌍",
            classe: "",
            descricao: "Bioma desconhecido",
            cenario: { elementos: [] },
            zonas: [{ topo: [50, 80], lado: [5, 95] }]
        };

        // ── SCENE (container do diorama) ──
        const scene = document.createElement("div");
        scene.className = `eco-scene ${infoBioma.classe}`;

        // ── CAMADA 1: CÉU (já vem do CSS background da .eco-scene) ──
        // (background é definido por .bioma-* no CSS)

        // ── CAMADA 2: NUVENS / ATMOSFERA ──
        const atmos = document.createElement("div");
        atmos.className = "eco-layer eco-atmosfera";
        atmos.setAttribute("aria-hidden", "true");
        scene.appendChild(atmos);

        // ── CAMADA 3: FUNDO (montanhas/horizonte distante) ──
        const fundo = document.createElement("div");
        fundo.className = "eco-layer eco-fundo";
        fundo.setAttribute("aria-hidden", "true");
        scene.appendChild(fundo);

        // ── CAMADA 4: CENÁRIO (árvores, água, cactos etc.) ──
        const cenarioLayer = document.createElement("div");
        cenarioLayer.className = "eco-layer eco-cenario";
        cenarioLayer.setAttribute("aria-hidden", "true");

        // injeta cada elemento de cenário
        infoBioma.cenario.elementos.forEach(elem => {
            const elCenario = criarElementoCenario(elem.tipo, elem.x, elem.y);
            cenarioLayer.appendChild(elCenario);
        });

        scene.appendChild(cenarioLayer);

        // ── CAMADA 5: CHÃO ──
        const chaoLayer = document.createElement("div");
        chaoLayer.className = "eco-layer eco-chao";
        chaoLayer.setAttribute("aria-hidden", "true");
        scene.appendChild(chaoLayer);

        // ── CAMADA 6: ANIMAIS ──
        const animaisLayer = document.createElement("div");
        animaisLayer.className = "eco-layer eco-animais";

        animais.forEach((animal, index) => {
            const { top, left } = posicionarAnimal(animal, index, bioma, animais.length);

            const el = document.createElement("div");
            el.className = "eco-animal";
            el.style.top  = `${top}%`;
            el.style.left = `${left}%`;

            // delay de animação escalonado para os animais
            el.style.animationDelay = `${(index * 0.7).toFixed(1)}s`;

            el.innerHTML = `
                <div class="eco-sprite">${animal.emoji || "🐾"}</div>
                <div class="eco-label">${animal.nome_popular || "Desconhecido"}</div>
            `;

            animaisLayer.appendChild(el);
        });

        scene.appendChild(animaisLayer);

        // ── CAMADA 7: UI (header, sempre visível no topo) ──
        const header = document.createElement("div");
        header.className = "eco-header";
        header.innerHTML = `
            <strong>${infoBioma.emoji} ${bioma}</strong>
            <small>${infoBioma.descricao}</small>
        `;
        scene.appendChild(header);

        container.appendChild(scene);
    });

    console.log("ECOSSISTEMA RENDERIZADO ✅");
}