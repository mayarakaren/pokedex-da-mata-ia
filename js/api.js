// =====================================
// GEMINI API
// Pokédex da Mata
// =====================================

import {
    MODELO,
    LIMIAR_CONFIANCA,
    carregarApiKey
} from "./config.js";


// =====================================
// IDENTIFICAÇÃO
// =====================================

export async function identificarEspecie(
    base64,
    mimeType,
    tema
) {

    const chave = carregarApiKey();

    if (!chave) {

        throw new Error(
            "Configure sua chave Gemini na engrenagem ⚙️"
        );

    }

    const especialista =
        tema?.especialista ||
        "um biólogo especialista na fauna brasileira";

    const alvo =
        tema?.alvo ||
        "espécie";

    const prompt = montarPrompt(
        especialista,
        alvo,
        tema
    );

    const body = {

        contents: [
            {
                parts: [
                    {
                        text: prompt
                    },
                    {
                        inline_data: {
                            mime_type: mimeType,
                            data: base64
                        }
                    }
                ]
            }
        ],

        generationConfig: {

            temperature: 0.2,

            responseMimeType:
                "application/json",

            responseSchema: {

                type: "object",

                properties: {

                    identificado: {
                        type: "boolean"
                    },

                    confianca: {
                        type: "integer"
                    },

                    nome_popular: {
                        type: "string"
                    },

                    nome_cientifico: {
                        type: "string"
                    },

                    descricao: {
                        type: "string"
                    },

                    bioma_principal: {
                        type: "string"
                    },

                    biomas: {

                        type: "array",

                        items: {
                            type: "string"
                        }

                    },
                    status_conservacao: {
                        type: "string"
                    },

                    curiosidades: {

                        type: "array",

                        items: {
                            type: "string"
                        }

                    },

                    especies_parecidas: {

                        type: "array",

                        items: {
                            type: "string"
                        }

                    },

                    mensagem: {
                        type: "string"
                    }

                },

                required: [

                    "identificado",
                    "confianca",

                    "nome_popular",
                    "nome_cientifico",

                    "descricao",
                    "bioma_principal",
                    "biomas",

                    "status_conservacao",

                    "curiosidades",

                    "especies_parecidas",

                    "mensagem"

                ]

            }

        }

    };

    const modelos = [

        MODELO,

        "gemini-2.5-flash-lite"

    ];

    let resposta;
    let ultimoErro;

    for (const modelo of modelos) {

        for (
            let tentativa = 0;
            tentativa < 3;
            tentativa++
        ) {

            try {

                resposta =
                    await chamarGemini(
                        modelo,
                        chave,
                        body
                    );

                return processarResposta(
                    resposta
                );

            } catch (erro) {

                ultimoErro = erro;

                const temporario =
                    erro.status === 429 ||
                    erro.status === 503;

                if (!temporario) {
                    throw erro;
                }

                await esperar(
                    1000 * (tentativa + 1)
                );

            }

        }

    }

    throw ultimoErro;

}


// =====================================
// CHAMADA API
// =====================================

async function chamarGemini(
    modelo,
    chave,
    body
) {

    const url =
        `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent?key=${chave}`;

    const response =
        await fetch(url, {

            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body:
                JSON.stringify(body)

        });

    if (!response.ok) {

        const erro =
            new Error(
                `Erro ${response.status}`
            );

        erro.status =
            response.status;

        if (
            response.status === 400 ||
            response.status === 403
        ) {

            throw new Error(
                "Chave Gemini inválida ou sem permissão."
            );

        }

        throw erro;

    }

    return response.json();

}


// =====================================
// PROCESSAR RETORNO
// =====================================

function processarResposta(
    resposta
) {

    const texto =

        resposta?.candidates?.[0]
            ?.content?.parts?.[0]?.text;

    if (!texto) {

        throw new Error(
            "A IA não retornou dados."
        );

    }

    let json;

    try {

        json = JSON.parse(texto);
        console.log(
            "RETORNO GEMINI:",
            JSON.stringify(json, null, 2)
        );

    } catch {

        throw new Error(
            "Resposta inválida da IA."
        );

    }

    return {

        identificado:
            json.identificado ?? false,

        confianca:
            json.confianca ?? 0,

        nome_popular:
            json.nome_popular ?? "Desconhecido",

        nome_cientifico:
            json.nome_cientifico ?? "",

        descricao:
            json.descricao ?? "",

        bioma_principal:
            json.bioma_principal ?? "",
        biomas:
            json.biomas ?? [],

        status_conservacao:
            json.status_conservacao ??
            "Não informado",

        curiosidades:
            json.curiosidades ?? [],

        especies_parecidas:
            json.especies_parecidas ??
            [],

        mensagem:
            json.mensagem ?? ""

    };

}


// =====================================
// PROMPT
// =====================================

function montarPrompt(
    especialista,
    alvo,
    tema
) {

    let prompt =

`Você é ${especialista}.

Analise a imagem enviada.

Identifique a ${alvo} presente nela.

REGRAS:

- Responda SOMENTE em JSON.
- Responda em português brasileiro.
- Seja extremamente preciso.
- Nunca invente espécies.
- Se não tiver certeza, marque identificado como false.

Caso a confiança seja menor que ${LIMIAR_CONFIANCA}%:

{
  "identificado": false
}

Retorne:

- nome popular
- nome científico
- descrição
- bioma_principal
  (o bioma mais representativo da espécie)
- biomas
  (array contendo todos os biomas brasileiros onde a espécie ocorre)
- status de conservação
- 5 curiosidades reais
- espécies parecidas

`;

    if (tema?.aviso) {

        prompt +=
`

EXEMPLO:

{
  "bioma_principal": "Pantanal",
  "biomas": [
    "Pantanal",
    "Cerrado",
    "Amazônia"
  ]
}

Nunca retorne os biomas em texto separado por vírgulas.
Sempre utilize o array biomas.

`;

        prompt +=

`\nInclua também este aviso:

${tema.aviso}

`;

    }

    return prompt;

}


// =====================================
// UTIL
// =====================================

function esperar(ms) {

    return new Promise(
        resolve =>
            setTimeout(resolve, ms)
    );

}

