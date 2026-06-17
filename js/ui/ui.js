// =====================================
// UI PRINCIPAL
// Pokédex da Mata
// =====================================


// =====================================
// HELPERS
// =====================================

const $ = (id) =>
    document.getElementById(id);


// =====================================
// TROCA DE TELAS
// =====================================

export function abrirTela(nomeTela) {

    const telas =
        document.querySelectorAll(".screen");

    telas.forEach(tela => {

        tela.classList.remove("active");

    });

    const telaDestino =
        document.getElementById(
            `screen${capitalize(nomeTela)}`
        );

    if (telaDestino) {

        telaDestino.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


// =====================================
// RENDERIZAÇÃO DOS TEMAS
// =====================================

export function renderizarTemas(temas) {

    const container =
        $("catGrid");

    if (!container) return;

    container.innerHTML = "";

    temas.forEach(tema => {

        const card =
            document.createElement("div");

        card.className =
            "scanner-card";

        card.innerHTML = `

             <div class="scanner-hero-icon">

                🐾

            </div>

            <div class="scanner-hero-content">

                <span class="scanner-tag">

                    IA Ambiental

                </span>

                <h2>

                    ${tema.nome}

                </h2>

                <p>

                    Tire uma foto ou envie uma imagem para identificar espécies da fauna brasileira.

                </p>

                <button
                    class="btnComecarScanner"
                    data-id="${tema.id}">

                    🚀 Iniciar Scanner

                </button>

            </div>

        `;

        container.appendChild(card);

        });


        // EVENTO DOS BOTÕES

        container
                .querySelectorAll(".btnComecarScanner")
                .forEach(btn => {

                    btn.addEventListener(
                        "click",
                        () => {

                            if (
                                typeof window.abrirTema ===
                                "function"
                            ) {

                                window.abrirTema(
                                    btn.dataset.id
                                );

                            }

                        }
                    );

                });

}

// =====================================
// TOAST
// =====================================

let toastTimeout;

export function mostrarToast(
    mensagem,
    tempo = 3000
) {

    const toast =
        $("toast");

    if (!toast) return;

    clearTimeout(
        toastTimeout
    );

    toast.textContent =
        mensagem;

    toast.classList.add(
        "show"
    );

    toastTimeout =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, tempo);

}

//Alerta de erro

        export function mostrarAlertaIA(
            titulo,
            mensagem
        ) {

            const modal =
                document.getElementById("modalAlerta");

            const tituloEl =
                document.getElementById("tituloAlerta");

            const texto =
                document.getElementById("mensagemAlerta");

            if (!modal) return;

            tituloEl.textContent = titulo;
            texto.textContent = mensagem;

            modal.classList.add("show");

        }

        export function configurarAlertaIA() {

            const btn =
                document.getElementById(
                    "fecharAlerta"
                );

            const modal =
                document.getElementById(
                    "modalAlerta"
                );

            if (!btn || !modal) return;

            btn.addEventListener(
                "click",
                () => {

                    modal.classList.remove(
                        "show"
                    );

                }
            );

        }

// =====================================
// LOADING
// =====================================

export function mostrarLoading() {

    const loading =
        $("analysing");

    if (!loading) return;

    loading.classList.add(
        "active"
    );

}

export function esconderLoading() {

    const loading =
        $("analysing");

    if (!loading) return;

    loading.classList.remove(
        "active"
    );

}


// =====================================
// RESULTADO
// =====================================

export function mostrarResultado() {

    const info =
        $("informacoes");

    if (!info) return;

    info.classList.add(
        "show"
    );

}

export function esconderResultado() {

    const info =
        $("informacoes");

    if (!info) return;

    info.classList.remove(
        "show"
    );

}


// =====================================
// CONTADOR DO ÁLBUM
// =====================================

export function atualizarContadorAlbum(
    quantidade
) {

    const contador =
        $("albumCount");

    if (!contador) return;

    contador.textContent =
        `${quantidade} espécie${quantidade !== 1 ? "s" : ""}`;

}


// =====================================
// LIMPAR PREVIEW
// =====================================

export function limparPreview() {

    const preview =
        $("previewImagem");

    if (!preview) return;

    preview.removeAttribute(
        "src"
    );

}


// =====================================
// DEFINIR PREVIEW
// =====================================

export function definirPreview(
    imagem
) {

    const preview =
        $("previewImagem");

    if (!preview) return;

    preview.src = imagem;

}


// =====================================
// RESET SCANNER
// =====================================

export function resetarScanner() {

    esconderResultado();

    esconderLoading();

    limparPreview();

    const nome =
        $("nomeAnimal");

    const cientifico =
        $("nomeCientifico");

    const descricao =
        $("descricao");

    const confianca =
        $("confianca");

    const curiosidades =
        $("curiosidades");

    const status =
        $("statusConservacao");

    const bioma =
        $("bioma");

    if (nome)
        nome.textContent = "—";

    if (cientifico)
        cientifico.textContent = "—";

    if (descricao)
        descricao.textContent = "";

    if (confianca)
        confianca.textContent = "0%";

    if (status)
        status.textContent = "—";

    if (curiosidades)
        curiosidades.innerHTML = "";

    if (bioma)
        bioma.innerHTML = "";

}


// =====================================
// UTIL
// =====================================

function capitalize(texto) {

    return (
        texto.charAt(0)
            .toUpperCase() +
        texto.slice(1)
    );

}