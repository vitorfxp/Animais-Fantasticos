# 🐾 Animais Fantásticos

> **Projeto de aprendizado:** este projeto foi desenvolvido por mim como parte do meu processo de estudo de JavaScript. Mais do que um site pronto, ele é um registro prático do que venho aprendendo: cada seção e cada interação foi uma oportunidade de entender melhor como a linguagem funciona no navegador.

Uma página web interativa que apresenta uma "enciclopédia" de animais fantásticos — raposa, esquilo, urso, lobo, babuíno e leão — com descrições, galeria de fotos e diversas seções dinâmicas construídas do zero com **HTML, CSS e JavaScript puro**.

---

## 📚 Sobre o projeto

Este é um **projeto de estudo pessoal**, feito por mim, João Vitor Ferreira Ribeiro, com o objetivo de praticar JavaScript moderno na prática. A ideia é aplicar, em um único projeto, os principais conceitos da linguagem: manipulação do DOM, eventos, classes, módulos, requisições assíncronas e organização de código.

Todo o JavaScript foi escrito à mão, dividido em módulos pequenos e reutilizáveis, cada um responsável por uma funcionalidade da página.

## ✨ Funcionalidades e diferenciais

- **Navegação por abas** entre os animais, com animação direcional na troca de conteúdo.
- **FAQ em acordeão** para expandir e recolher perguntas.
- **Galeria em formato de slide/carrossel**, arrastável com mouse e touch, com controles personalizados e navegação por índice.
- **Contador animado de números** por espécie, com os dados carregados de um arquivo JSON via `fetch` e disparo da animação por `MutationObserver`.
- **Cotação do Bitcoin em tempo real**, consultando a API pública do blockchain.info.
- **Tooltip dinâmico** no mapa da seção de contato.
- **Modal de login** que abre, fecha e também fecha ao clicar fora dele.
- **Menu mobile** com botão hambúrguer e fechamento ao clicar fora.
- **Dropdown de navegação** no menu principal.
- **Scroll suave** entre as seções e **animação de revelação** dos blocos conforme aparecem na tela.
- **Indicador de horário de funcionamento**, mostrando se o estabelecimento está aberto de acordo com o dia da semana e a hora atuais.
- **Código modular**: cada funcionalidade vive em seu próprio arquivo ES Module, com utilitários reutilizáveis como `debounce`, `outsideClick` e `bindEvents`.
- **Build com Webpack** e padronização de código com **ESLint**.

## 🛠️ Tecnologias

- **HTML5** e **CSS3** (layout, animações e componentes de interface)
- **JavaScript (ES6+)** com **ES Modules**
- **Webpack 5** para empacotamento
- **ESLint** para padronização e qualidade do código

## 📁 Estrutura do projeto

```
animais-fantasticos/
├── css/                  # estilos separados por componente
│   ├── style.css         # ponto de entrada dos estilos
│   ├── geral.css
│   ├── menu-mobile.css
│   ├── dropdown.css
│   ├── modal.css
│   ├── numero.css
│   ├── slide.css
│   └── tooltip.css
├── js/
│   ├── modules/          # um módulo para cada funcionalidade
│   │   ├── accordion.js
│   │   ├── bind.js
│   │   ├── debounce.js
│   │   ├── dropdown.js
│   │   ├── fetch-animais.js
│   │   ├── fetch-btc.js
│   │   ├── funcionamento.js
│   │   ├── menu-mobile.js
│   │   ├── modal.js
│   │   ├── numeros.js
│   │   ├── outside.js
│   │   ├── scroll.js
│   │   ├── slide.js
│   │   ├── tab-navegacao.js
│   │   └── tooltip.js
│   └── main.js           # ponto de entrada que inicializa tudo
├── img/                  # imagens dos animais e da galeria
├── dist/                 # bundle gerado pelo Webpack
├── animais.json         # dados utilizados na seção de números
├── index.html            # página principal
├── eslint.config.mjs
└── package.json
```

## 🚀 Como executar

Pré-requisito: ter o **Node.js** instalado.

```bash
# 1. instale as dependências
npm install

# 2. compile o JavaScript em modo de desenvolvimento (com watch)
npm run dev

# ou gere a versão de produção
npm run build
```

Depois, abra o `index.html` com um servidor local (por exemplo, a extensão **Live Server** do VS Code, ou `npx serve`). O uso de um servidor é recomendado porque a página faz `fetch` de arquivos locais e usa caminhos absolutos para CSS e imagens.

## 🎯 O que pratiquei neste projeto

- Seleção e manipulação de elementos do DOM
- Eventos: clique, scroll, mouse, touch, resize
- Classes, herança, `bind` e organização orientada a objetos
- Assincronismo com `async/await` e consumo de APIs
- Modularização com ES Modules e ferramentas de build
- Animação de interface com CSS e JavaScript

## 👤 Autor

Desenvolvido por mim, **João Vitor Ferreira Ribeiro** ([vitorfxp](https://github.com/vitorfxp)) — como projeto de aprendizado de JavaScript.

## 📄 Licença

Este projeto está sob a licença **MIT** (veja o arquivo [LICENSE](./LICENSE)).
