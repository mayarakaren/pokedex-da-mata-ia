// =====================================
// TABS
// Dados | Habitat | Ecossistema
// =====================================

let configurado = false;

import {
    atualizarMapa
} from "../features/mapa.js";

import {
     getAlbum 
    } from "../features/album.js";

import { 
    renderEcossistema 
} from "../features/ecossistema.js";

// =====================================
// INICIALIZAR TABS
// =====================================

export function configurarTabs() {

    if (configurado) return;

    configurado = true;

    const botoes =
        document.querySelectorAll(".tab-btn");

    if (!botoes.length) return;

    botoes.forEach(botao => {

        botao.addEventListener(
            "click",
            () => ativarTab(botao)
        );

    });

}


// =====================================
// ATIVAR TAB
// =====================================

function ativarTab(botao) {

    const alvo =
        botao.dataset.tab;

    if (!alvo) return;

    limparTabs();

    botao.classList.add("active");

    const conteudo =
        document.getElementById(alvo);

    if (conteudo) {
    conteudo.classList.add("active");
}

    if (alvo === "habitat") {

    setTimeout(() => {

        if (window.mapaAtual) {

            window.mapaAtual.invalidateSize(true);

            window.dispatchEvent(
                new Event("resize")
            );

        }

    }, 300);

}
    console.log("ALBUM:", getAlbum());

    if (alvo === "ecossistema") {
        renderEcossistema();
    }

}


// =====================================
// LIMPAR TODAS AS TABS
// =====================================

function limparTabs() {

    document
        .querySelectorAll(".tab-btn")
        .forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });

    document
        .querySelectorAll(".tab-content")
        .forEach(content => {

            content.classList.remove(
                "active"
            );

        });

}


// =====================================
// ABRIR TAB VIA JS
// =====================================

export function abrirTab(nomeTab) {

    const botao =
        document.querySelector(
            `.tab-btn[data-tab="${nomeTab}"]`
        );

    if (botao) {

        ativarTab(botao);

    }

}


// =====================================
// RESETAR TABS
// =====================================

export function resetarTabs() {

    abrirTab("dados");

}