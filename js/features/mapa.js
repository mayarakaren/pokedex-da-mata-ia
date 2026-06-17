// js/features/mapa.js

// =====================================
// MAPA LEAFLET
// =====================================

let mapa = null;

let camadaBiomas = null;

let marcadoresAnimais = [];

const CENTRO_BRASIL = [-14.235, -51.9253];


// =====================================
// ÍCONES DOS ANIMAIS
// =====================================

const ICONES_ANIMAIS = {

    "onça-pintada": "🐆",
    "onca-pintada": "🐆",

    "capivara": "🦫",

    "quati": "🦝",

    "anta": "🦌",

    "tamanduá-bandeira": "🐜",
    "tamandua-bandeira": "🐜",

    "lobo-guará": "🐺",
    "lobo-guara": "🐺",

    "mico-leao-dourado": "🐒",
    "mico-leão-dourado": "🐒",

    "macaco-prego": "🐒",

    "bugio": "🐒",

    "jaguatirica": "🐆",

    "veado-campeiro": "🦌",

    "cachorro-do-mato": "🐕",

    "cateto": "🐗",

    "queixada": "🐗"

};


// =====================================
// INICIALIZAÇÃO
// =====================================

export function inicializarMapa() {

    const container =
        document.getElementById("mapa");

    if (!container) return;

    if (mapa) {

        mapa.invalidateSize();

        return;

    }

    mapa = L.map("mapa", {

        zoomControl: true

    });

    window.mapaAtual = mapa;

    mapa.setView(
        CENTRO_BRASIL,
        4
    );

    L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        {
            attribution:
                "© OpenStreetMap © CARTO",
            maxZoom: 18
        }
    ).addTo(mapa);

    carregarBiomasGeoJSON();

    mapa.whenReady(() => {

        setTimeout(() => {

            mapa.invalidateSize(true);

        }, 500);

        setTimeout(() => {

            mapa.invalidateSize(true);

        }, 1000);

        setTimeout(() => {

            mapa.invalidateSize(true);

        }, 1500);

    });

}


// =====================================
// MOSTRAR DISTRIBUIÇÃO
// =====================================

export function mostrarDistribuicaoBioma(
    nomeBioma,
    nomeAnimal = null
) {

    if (!mapa || !camadaBiomas)
        return;

    limparMarcadores();

    const biomasAnimal = Array.isArray(nomeBioma)
        ? nomeBioma.map(normalizar)
        : [normalizar(nomeBioma)];

    let centroPrincipal = null;

    camadaBiomas.eachLayer(layer => {

        const nomeLayer =
            normalizar(
                layer.feature.properties.bioma
            );

        const ativo =
            biomasAnimal.includes(
                nomeLayer
            );

            console.log(
                "Layer:",
                nomeLayer,
                "Ativo:",
                ativo
            );

            if (
                ativo &&
                !centroPrincipal
            ) {

                centroPrincipal =
                    layer
                        .getBounds()
                        .getCenter();

                console.log(
                    "CENTRO:",
                    centroPrincipal
                );

            }

        layer.setStyle({

            fillOpacity:
                ativo ? 0.80 : 0.05,

            weight:
                ativo ? 4 : 1,

            opacity:
                ativo ? 1 : 0.25

        });

        if (
            ativo &&
            !centroPrincipal
        ) {

            centroPrincipal =
                layer
                    .getBounds()
                    .getCenter();

        }

    });

    if (!centroPrincipal)
        return;

    const emoji =
        obterEmojiAnimal(
            nomeAnimal
        );

    const icon =
        L.divIcon({

            className:
                "animal-marker",

            html: `
                <div class="animal-pin">
                    ${emoji}
                </div>
            `,

            iconSize: [40, 40],

            iconAnchor: [20, 20]

        });

    const marcador =
        L.marker(
            centroPrincipal,
            { icon }
        )
        .addTo(mapa);

    marcador.bindPopup(`
        <strong>
            ${nomeAnimal || "Animal"}
        </strong>
        <br>
        🌿 ${
            Array.isArray(nomeBioma)
                ? nomeBioma.join(", ")
                : nomeBioma
        }
    `);

    marcadoresAnimais.push(
        marcador
    );

    // mapa.flyTo(
    //     centroPrincipal,
    //     5.5,
    //     {
    //         duration: 1.5
    //     }
    // );

    mapa.setView(
        [centroPrincipal.lat, centroPrincipal.lng],
        5
    );

    console.log(
        "VOANDO PARA:",
        centroPrincipal
    );

    mapa.setView(
        centroPrincipal,
        5
    );

    setTimeout(() => {

        mapa.invalidateSize(
            true
        );

    }, 500);

}

// =====================================
// ATUALIZAR
// =====================================

export function atualizarMapa() {

    if (!mapa) return;

    setTimeout(() => {

        mapa.invalidateSize(true);

    }, 200);

}


// =====================================
// LIMPAR
// =====================================

export function limparMapa() {

    if (!mapa) return;

    limparMarcadores();

    camadaBiomas?.eachLayer(
        layer => {

            layer.setStyle({

                fillOpacity: 0.05,

                weight: 1,

                opacity: 0.25

            });

        }
    );

    mapa.flyTo(
        CENTRO_BRASIL,
        4,
        {
            duration: 1
        }
    );

    setTimeout(() => {

        mapa.invalidateSize(
            true
        );

    }, 300);

}


// =====================================
// LIMPAR MARCADORES
// =====================================

function limparMarcadores() {

    marcadoresAnimais.forEach(
        marcador =>
            mapa.removeLayer(
                marcador
            )
    );

    marcadoresAnimais = [];

}


// =====================================
// NORMALIZAR
// =====================================

function normalizar(texto) {

    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(
            /[\u0300-\u036f]/g,
            ""
        )
        .trim();

}


// =====================================
// EMOJI ANIMAL
// =====================================

function obterEmojiAnimal(
    nomeAnimal
) {

    const chave =
        normalizar(nomeAnimal);

    return (
        ICONES_ANIMAIS[chave]
        || "🐾"
    );

}


// =====================================
// CARREGAR GEOJSON
// =====================================

async function carregarBiomasGeoJSON() {

    try {

        const response =
            await fetch(
                "./data/biomas.geojson"
            );

        const geojson =
            await response.json();

        const cores = {

            amazonia: "#2ecc71",

            cerrado: "#f1c40f",

            caatinga: "#e67e22",

            pantanal: "#3498db",

            "mata atlantica":
                "#27ae60",

            pampa: "#9b59b6"

        };

        camadaBiomas =
            L.geoJSON(
                geojson,
                {

                    style: feature => {

                        const nome =
                            normalizar(
                                feature.properties.bioma
                            );

                        return {

                            color:
                                cores[nome]
                                || "#ffffff",

                            fillColor:
                                cores[nome]
                                || "#ffffff",

                            weight: 1,
                            opacity: 0.25,
                            fillOpacity: 0.05

                        };

                    }

                }

            ).addTo(mapa);

        setTimeout(() => {

            mapa.fitBounds(
                camadaBiomas.getBounds()
            );

            mapa.invalidateSize(true);

        }, 300);

    }

    catch (erro) {

        console.error(
            "Erro carregando biomas:",
            erro
        );

    }

}