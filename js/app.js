// =====================================
// APP PRINCIPAL
// Pokédex da Mata
// =====================================

import {
    TEMAS
} from "./config.js";

import {
    abrirTela,
    renderizarTemas,
    mostrarToast,
    configurarAlertaIA
} from "./ui/ui.js";

import {
    abrirModalApi
} from "./ui/modal.js";

import {
    configurarTabs
} from "./ui/tabs.js";

import {
    iniciarScanner
} from "./features/scanner.js";

import {
    carregarAlbum,
    configurarLimpezaAlbum
} from "./features/album.js";

import {
    carregarBiomas
} from "./features/bioma.js";

import {
    inicializarMapa
} from "./features/mapa.js";


// =====================================
// INICIALIZAÇÃO
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    async () => {

        console.log(
            "Pokédex da Mata iniciada 🌿"
        );

        try {

            await iniciarAplicacao();

        } catch (erro) {

            console.error(erro);

            mostrarToast(
                "Erro ao iniciar aplicação."
            );

        }

    }
);


// =====================================
// APP
// =====================================

async function iniciarAplicacao() {

    renderizarTemas(TEMAS);

    configurarTabs();

    carregarAlbum();

    configurarLimpezaAlbum();

    configurarAlertaIA();

    await carregarBiomas();

    configurarEventos();

    abrirTela("catalogo");

}


// =====================================
// EVENTOS GERAIS
// =====================================

function configurarEventos() {

    configurarEngrenagem();

    configurarBotaoVoltar();

    configurarBotaoIniciar();

}


// =====================================
// MODAL API
// =====================================

function configurarEngrenagem() {

    const gear =
        document.getElementById("gear");

    if (!gear) return;

    gear.addEventListener(
        "click",
        abrirModalApi
    );

}


// =====================================
// VOLTAR
// =====================================

function configurarBotaoVoltar() {

    const btnBack =
        document.getElementById("btnBack");

    if (!btnBack) return;

    btnBack.addEventListener(
        "click",
        () => {

            abrirTela("catalogo");

        }
    );

}


// =====================================
// BOTÃO INICIAR
// =====================================

function configurarBotaoIniciar() {

    const btn =
        document.getElementById("btnIniciar");

    if (!btn) return;

    btn.addEventListener(
        "click",
        () => {

            abrirTema("mamiferos");

        }
    );

}


// =====================================
// ABRIR TEMA
// =====================================

export function abrirTema(idTema) {

    const tema =
        TEMAS.find(
            item => item.id === idTema
        );

    if (!tema) {

        mostrarToast(
            "Tema não encontrado."
        );

        return;

    }

    window.temaAtual = tema;

    aplicarTemaVisual(tema);

    atualizarCabecalhoScanner(
        tema
    );

    abrirTela("scanner");

    inicializarMapa();

    iniciarScanner();

}


// =====================================
// VISUAL DO TEMA
// =====================================

function aplicarTemaVisual(
    tema
) {

    document.documentElement
        .style
        .setProperty(
            "--primary",
            tema.cor
        );

    document.documentElement
        .style
        .setProperty(
            "--secondary",
            tema.cor2
        );

}


// =====================================
// TOPO DO SCANNER
// =====================================

function atualizarCabecalhoScanner(
    tema
) {

    const titulo =
        document.getElementById(
            "barTitle"
        );

    const subtitulo =
        document.getElementById(
            "barSub"
        );

    if (titulo) {

        titulo.textContent =
            tema.nome;

    }

    if (subtitulo) {

        subtitulo.textContent =
            `IA identificando ${tema.alvo}`;

    }

}


// =====================================
// GLOBAL
// =====================================

window.abrirTema =
    abrirTema;