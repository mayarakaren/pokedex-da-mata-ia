// js/features/bioma.js

// =====================================
// BANCO DE DADOS DE BIOMAS
// =====================================

let ESPECIES = [];


// =====================================
// CARREGAR JSON
// =====================================

export async function carregarBiomas() {

    try {

        const response =
            await fetch("./data/mamiferos.json");

        if (!response.ok) {
            throw new Error("Erro ao carregar JSON");
        }

        ESPECIES = await response.json();

        console.log(
            `Biomas carregados: ${ESPECIES.length} registros`
        );

    } catch (erro) {

        console.error(
            "Erro ao carregar biomas:",
            erro
        );

        ESPECIES = [];

    }

}


// =====================================
// BUSCAR BIOMA PELA ESPÉCIE
// =====================================

export function buscarBiomaPorEspecie(
    nomeCientifico
) {

    if (!nomeCientifico) return null;

    const especie = ESPECIES.find(item => {

        const cientifico =
            item.nome_cientifico ||
            item.cientifico ||
            "";

        return (
            cientifico.toLowerCase().trim() ===
            nomeCientifico.toLowerCase().trim()
        );

    });

    return especie?.bioma || null;

}


// =====================================
// MOSTRAR BIOMA NA INTERFACE
// =====================================

export function mostrarBioma(nomeBioma) {

    const container =
        document.getElementById("bioma");

    if (!container) return;

    if (!nomeBioma) {

        container.innerHTML = `

            <div class="bioma-card">

                <strong>
                    Bioma não identificado
                </strong>

            </div>

        `;

        return;

    }

    container.innerHTML = `

        <div class="bioma-card">

            <strong>🌿 ${escapeHtml(nomeBioma)}</strong>

        </div>

    `;

}


// =====================================
// UTIL
// =====================================

function escapeHtml(texto) {

    return String(texto ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}