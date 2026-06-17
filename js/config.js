// =====================================
// CONFIGURAÇÕES GERAIS
// Pokédex da Mata
// =====================================


// =====================================
// GEMINI
// =====================================

export const MODELO =
    "gemini-2.5-flash";

export const LIMIAR_CONFIANCA =
    80;


// =====================================
// STORAGE
// =====================================

export const STORAGE_KEY =
    "pokedex_album";

const API_KEY_STORAGE =
    "gemini_api_key";


// =====================================
// API KEY
// =====================================

export let API_KEY = "";

export function salvarApiKey(
    chave
) {

    API_KEY = chave;

    localStorage.setItem(
        API_KEY_STORAGE,
        chave
    );

}

export function carregarApiKey() {

    const chave =
        localStorage.getItem(
            API_KEY_STORAGE
        );

    if (chave) {

        API_KEY = chave;

    }

    return API_KEY;

}

export function removerApiKey() {

    API_KEY = "";

    localStorage.removeItem(
        API_KEY_STORAGE
    );

}


// =====================================
// TEMAS
// =====================================

export const TEMAS = [

    {
        id: "mamiferos",

        nome: "Mamíferos",

        descricao:
            "Fauna terrestre brasileira",

        alvo:
            "mamífero brasileiro",

        especialista:
            "um mastozoólogo especialista em mamíferos brasileiros",

        cor:
            "#f0b24a",

        cor2:
            "#f0d24a"
    },

//     {
//         id: "aves",

//         nome:
//             "Aves",

//         descricao:
//             "Pássaros e aves nativas",

//         alvo:
//             "ave brasileira",

//         especialista:
//             "um ornitólogo especialista em aves brasileiras",

//         cor:
//             "#3ef0a0",

//         cor2:
//             "#22d3ee"
//     },

//     {
//         id: "repteis",

//         nome:
//             "Répteis e Anfíbios",

//         descricao:
//             "Cobras, lagartos e anfíbios",

//         alvo:
//             "réptil ou anfíbio brasileiro",

//         especialista:
//             "um herpetólogo especialista em répteis e anfíbios brasileiros",

//         cor:
//             "#7ef03e",

//         cor2:
//             "#3ef0a0",

//         aviso:
//             "Nunca tente capturar ou manusear animais silvestres."
//     },

//     {
//         id: "plantas",

//         nome:
//             "Plantas",

//         descricao:
//             "Espécies vegetais brasileiras",

//         alvo:
//             "planta brasileira",

//         especialista:
//             "um botânico especialista na flora brasileira",

//         cor:
//             "#5fcf6e",

//         cor2:
//             "#c8f06b"
//     },

//     {
//         id: "insetos",

//         nome:
//             "Insetos",

//         descricao:
//             "A fauna invisível da mata",

//         alvo:
//             "inseto brasileiro",

//         especialista:
//             "um entomólogo especialista em insetos brasileiros",

//         cor:
//             "#aef03e",

//         cor2:
//             "#e0f04a"
//     },

//     {
//         id: "frutas",

//         nome:
//             "Frutas",

//         descricao:
//             "Frutas nativas e tropicais",

//         alvo:
//             "fruta brasileira",

//         especialista:
//             "um agrônomo especialista em frutas brasileiras",

//         cor:
//             "#ff9f45",

//         cor2:
//             "#ffd24a"
//     }

];


// =====================================
// INICIALIZAÇÃO
// =====================================

carregarApiKey();