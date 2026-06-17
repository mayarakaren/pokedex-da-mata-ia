// js/features/scanner.js

// =====================================
// SCANNER
// =====================================

import { identificarEspecie } from "../api.js";

import { carregarApiKey } from "../config.js";

import {
    mostrarToast,
    mostrarLoading,
    esconderLoading,
    mostrarAlertaIA
} from "../ui/ui.js";

import { salvarNoAlbum } from "./album.js";

import { renderEcossistema } from "./ecossistema.js";

import {
    mostrarBioma,
    buscarBiomaPorEspecie
} from "./bioma.js";

import { mostrarDistribuicaoBioma } from "./mapa.js";

import { TEMAS } from "../config.js";


// =====================================
// CONTROLE
// =====================================

let configurado = false;


// =====================================
// INICIAR
// =====================================

export function iniciarScanner() {

    if (!configurado) {

        configurarEventos();

        configurado = true;

    }

    resetarTela();

}


// =====================================
// EVENTOS
// =====================================

function configurarEventos() {

    const btnCamera = document.getElementById("btnCamera");
    const btnGaleria = document.getElementById("btnGaleria");
    const inputCamera = document.getElementById("inputCamera");
    const inputGaleria = document.getElementById("inputGaleria");

    // CÂMERA
    if (btnCamera && inputCamera) {

        btnCamera.addEventListener("click", () => {
            if (!possuiApi()) return;
            inputCamera.click();
        });

        inputCamera.addEventListener("change", async (event) => {

            const arquivo = event.target.files?.[0];
            if (!arquivo) return;

            await processarImagem(arquivo);
            event.target.value = "";

        });

    }

    // GALERIA
    if (btnGaleria && inputGaleria) {

        btnGaleria.addEventListener("click", () => {
            if (!possuiApi()) return;
            inputGaleria.click();
        });

        inputGaleria.addEventListener("change", async (event) => {

            const arquivo = event.target.files?.[0];
            if (!arquivo) return;

            await processarImagem(arquivo);
            event.target.value = "";

        });

    }

}


// =====================================
// VERIFICA API
// =====================================

function possuiApi() {

    const chave = carregarApiKey();

    if (!chave) {
        mostrarToast("Configure sua chave Gemini na engrenagem ⚙️");
        return false;
    }

    return true;
}


// =====================================
// RESETAR TELA
// =====================================

function resetarTela() {

    const preview = document.getElementById("previewImagem");
    const info = document.getElementById("informacoes");

    if (preview) preview.removeAttribute("src");

    if (info) info.style.display = "none";

}


// =====================================
// PROCESSAR IMAGEM
// =====================================

async function processarImagem(arquivo) {

    try {

        mostrarLoading();

        const scan =
        document.getElementById("scanEffect");

        const scannerScreen =
            document.querySelector(".scanner-screen");

        const dataUrl = await lerArquivo(arquivo);

        mostrarPreview(dataUrl);

        if (scan)
            scan.classList.add("active");

        if (scannerScreen)
            scannerScreen.classList.add("scanning");


        const base64 = dataUrl.split(",")[1];
        const mimeType = arquivo.type || "image/jpeg";

        const tema = TEMAS[0];

        const resultado = await identificarEspecie(
            base64,
            mimeType,
            tema
        );

        if (!resultado.identificado) {

            mostrarAlertaIA(

                "Espécie incompatível",

                resultado.mensagem ||

                "A IA não conseguiu identificar o animal da imagem."

            );

            return;

        }

        renderizarResultado(resultado);

        // =====================================
        // BIOMA CONSISTENTE (REGRA PRINCIPAL)
        // =====================================

        const biomaPrincipal =
            resultado.bioma_principal ||
            buscarBiomaPorEspecie(resultado.nome_cientifico) ||
            (resultado.biomas?.[0] ?? null);

        salvarNoAlbum({
            nome_popular: resultado.nome_popular,
            nome_cientifico: resultado.nome_cientifico,
            imagem: dataUrl,

            bioma_principal: biomaPrincipal,

            biomas:
                resultado.biomas?.length
                    ? resultado.biomas
                    : (biomaPrincipal ? [biomaPrincipal] : [])
        });
    } catch (erro) {

        console.error(erro);

        mostrarToast(erro.message || "Erro inesperado.");

    } finally {
        const scan =
        document.getElementById("scanEffect");

        const scannerScreen =
            document.querySelector(".scanner-screen");

        if (scan)
            scan.classList.remove("active");

        if (scannerScreen)
            scannerScreen.classList.remove("scanning");
        esconderLoading();
    }

    renderEcossistema();
    
}


// =====================================
// PREVIEW
// =====================================

function mostrarPreview(dataUrl) {

    const preview = document.getElementById("previewImagem");

    if (preview) preview.src = dataUrl;

}


// =====================================
// LER ARQUIVO
// =====================================

function lerArquivo(arquivo) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.onerror = () =>
            reject(new Error("Erro ao ler imagem."));

        reader.readAsDataURL(arquivo);

    });

}


// =====================================
// RESULTADO
// =====================================

function renderizarResultado(dado) {

    const info = document.getElementById("informacoes");

    if (info) info.style.display = "block";

    const nome = document.getElementById("nomeAnimal");
    const cientifico = document.getElementById("nomeCientifico");

    if (nome) nome.textContent = dado.nome_popular || "—";
    if (cientifico) cientifico.textContent = dado.nome_cientifico || "—";

    const descricao = document.getElementById("descricao");
    if (descricao) descricao.textContent = dado.descricao || "";

    const confianca = document.getElementById("confianca");
    if (confianca) confianca.textContent = `${dado.confianca || 0}%`;

    const status = document.getElementById("statusConservacao");
    if (status) status.textContent = dado.status_conservacao || "Não informado";

    const curiosidades = document.getElementById("curiosidades");

    if (curiosidades) {

        curiosidades.innerHTML = "";

        (dado.curiosidades || []).forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            curiosidades.appendChild(li);
        });

    }

    // =====================================
    // BIOMA (REGRA CENTRAL)
    // =====================================

    const biomaPrincipal =
        dado.bioma_principal ||
        buscarBiomaPorEspecie(dado.nome_cientifico) ||
        (dado.biomas?.[0] ?? null);

    mostrarBioma(biomaPrincipal);

    mostrarDistribuicaoBioma(
        biomaPrincipal,
        dado.nome_popular
    );

    // =====================================
    // SCROLL
    // =====================================

    info.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}