// js/features/album.js

// =====================================
// ÁLBUM DE DESCOBERTAS
// =====================================

import { STORAGE_KEY } from "../config.js";


// =====================================
// RECUPERAR ÁLBUM (INTERNO)
// =====================================

function obterAlbum() {

    try {

        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        if (!Array.isArray(data)) {
            return [];
        }

        return data.map(normalizarAnimal);

    } catch {

        return [];

    }

}


// =====================================
// NORMALIZAR DADO ANIMAL
// (evita quebrar ecossistema/mapa depois)
// =====================================

function normalizarAnimal(animal) {

    const biomaPrincipal =
        animal?.bioma_principal ||
        (Array.isArray(animal?.biomas) ? animal.biomas[0] : null) ||
        null;

    const biomas =
        Array.isArray(animal?.biomas) && animal.biomas.length > 0
            ? animal.biomas
            : (biomaPrincipal ? [biomaPrincipal] : []);

    return {
        nome_popular: animal?.nome_popular || "Desconhecido",
        nome_cientifico: animal?.nome_cientifico || "",
        imagem: animal?.imagem || "",

        bioma_principal: biomaPrincipal,
        biomas: biomas,

    };
}


// =====================================
// SALVAR ESPÉCIE
// =====================================

export function salvarNoAlbum(animal) {

    const album = obterAlbum();

    const normalizado = normalizarAnimal(animal);

    const existe = album.find(item =>
        item.nome_cientifico === normalizado.nome_cientifico
    );

    if (existe) return;

    album.unshift(normalizado);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(album)
    );

    carregarAlbum();

}


// =====================================
// CARREGAR ÁLBUM
// =====================================

export function carregarAlbum() {

    const container =
        document.getElementById("album");

    const contador =
        document.getElementById("albumCount");

    if (!container) return;

    const album = obterAlbum();

    if (contador) {

        contador.textContent =
            `${album.length} espécie${album.length !== 1 ? "s" : ""}`;

    }

    if (!album.length) {

        container.innerHTML = `
            <div class="album-empty">
                Nenhuma espécie identificada ainda.
            </div>
        `;

        return;

    }

    container.innerHTML = album.map(animal => `

        <div class="album-item">

            ${
                animal.imagem
                    ? `<img src="${animal.imagem}" alt="${escapeHtml(animal.nome_popular)}">`
                    : `<div class="album-placeholder">🐾</div>`
            }

        </div>

    `).join("");

}


// =====================================
// LIMPAR ÁLBUM
// =====================================

export function limparAlbum() {

    localStorage.removeItem(STORAGE_KEY);

    carregarAlbum();

}


// =====================================
// EXPORTAR ÁLBUM
// =====================================

export function getAlbum() {

    const album = obterAlbum();

    if (!Array.isArray(album)) {
        console.warn("ALBUM INVÁLIDO:", album);
        return [];
    }

    return album;
}

// =====================================
// SEGURANÇA HTML
// =====================================

function escapeHtml(texto) {

    return String(texto ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


// =====================================
// LIMPEZA DO ALBUM
// =====================================
export function configurarLimpezaAlbum() {

    const btn =
        document.getElementById(
            "btnLimparAlbum"
        );

    const modal =
        document.getElementById(
            "modalLimparAlbum"
        );

    const confirmar =
        document.getElementById(
            "confirmarLimparAlbum"
        );

    const cancelar =
        document.getElementById(
            "cancelarLimparAlbum"
        );

    if (!btn || !modal) return;

    btn.addEventListener("click", () => {

        modal.classList.add("show");

    });

    cancelar?.addEventListener("click", () => {

        modal.classList.remove("show");

    });

    confirmar?.addEventListener("click", () => {

        limparAlbum();

        modal.classList.remove("show");

    });

}