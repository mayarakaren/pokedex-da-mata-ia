# 🐾 Pokédex da Mata

Uma Pokédex da fauna brasileira desenvolvida com Inteligência Artificial, capaz de identificar espécies através de fotos utilizando a API Gemini.

![Status:](https://img.shields.io/badge/status-em%20desenvolvimento-green) <br>
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow) <br>
![Gemini](https://img.shields.io/badge/Google-Gemini-blue)

---

## 🌿 Sobre o Projeto

A Pokédex da Mata é uma aplicação web educacional criada para incentivar o aprendizado sobre a biodiversidade brasileira.

O usuário pode fotografar ou enviar uma imagem de um animal e a IA realiza a identificação da espécie, exibindo informações detalhadas sobre:

- Nome popular
- Nome científico
- Descrição
- Status de conservação
- Curiosidades
- Bioma principal
- Distribuição geográfica
- Ecossistema

Além disso, cada espécie identificada é armazenada em um álbum de descobertas.

---

## ✨ Funcionalidades

### 🔎 Scanner Inteligente

- Captura pela câmera
- Upload pela galeria
- Identificação utilizando IA (Gemini)

### 📚 Álbum de Descobertas

- Histórico de espécies identificadas
- Persistência utilizando LocalStorage
- Limpeza completa do álbum

### 🌎 Habitat e Distribuição

- Exibição do bioma brasileiro
- Mapa interativo com Leaflet

### 🌿 Ecossistema

- Organização automática das espécies por bioma
- Visualização da biodiversidade encontrada

### ⚠️ Validação Inteligente

Caso a imagem não seja compatível com o tema selecionado (ex.: répteis em um scanner de mamíferos), a aplicação exibe um alerta explicando o motivo da rejeição.

---

## 🧠 Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (ES Modules)
- Google Gemini API
- Leaflet.js
- LocalStorage

---

## 📂 Estrutura do Projeto

```text
pokedex-da-mata/

├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── pokedex.css
│   │   └── animations.css
│
├── js/
│   ├── features/
│   │   ├── album.js
│   │   ├── bioma.js
│   │   ├── ecossistema.js
│   │   ├── mapa.js
│   │   └── scanner.js
│   │
│   ├── ui/
│   │   ├── modal.js
│   │   ├── tabs.js
│   │   └── ui.js
│   │
│   ├── api.js
│   ├── app.js
│   └── config.js
│
└── index.html
````

---

## ⚙️ Configuração

### 1. Clone o projeto

```bash
git clone https://github.com/seuusuario/pokedex-da-mata.git
```

### 2. Abra o projeto

Basta abrir o arquivo:

```text
index.html
```

ou utilizar uma extensão como:

* Live Server (VSCode)

---

## 🔑 Configurando a API Gemini

1. Acesse:

[https://aistudio.google.com/](https://aistudio.google.com/)

2. Gere uma chave da API.

3. Clique na engrenagem ⚙️ dentro da aplicação.

4. Cole sua chave Gemini.

5. Salve.

A chave será armazenada localmente no navegador.

---

## 🚀 Futuras Melhorias

* Identificação de aves
* Identificação de répteis
* Identificação de plantas
* Identificação de insetos
* Sistema de conquistas
* Ranking de descobertas
* Exportação do álbum
* Banco de dados online
* PWA para dispositivos móveis

---

## 🎓 Objetivo Educacional

Este projeto foi desenvolvido para apoiar atividades de educação ambiental, tecnologia e inteligência artificial, permitindo que estudantes aprendam sobre a biodiversidade brasileira de forma interativa.

---

## 👩‍💻 Desenvolvido por

Projeto criado para atividades educacionais do Núcleo WIT e ensino de Inteligência Artificial aplicada à educação ambiental.
