# Página de Erro 404 — Pelúcias & Cia

🔗 **Acesse o projeto online aqui:** [Demonstração Ao Vivo](https://404-monstrinho-react.vercel.app/)

Projeto criado como estudo de **React**, desenvolvido durante meu processo de aprendizado da biblioteca. A proposta foi construir uma página de erro 404 personalizada, com navbar responsiva, animação em vídeo e um layout adaptado para diferentes tamanhos de tela.

## 🎯 Sobre o projeto

Este projeto foi feito com foco em fixar os conceitos fundamentais do React, como:

- Componentização
- Uso de `useState` para controlar estados (ex: abertura/fechamento do menu mobile)
- Renderização condicional de classes
- Organização de estilos com **CSS puro** (sem frameworks de UI)

## 🛠️ Tecnologias utilizadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- CSS puro (sem bibliotecas de estilo)

## 📁 Estrutura de componentes

```
src/
├── components/
│   ├── Navbar.jsx        # Barra de navegação responsiva com menu hambúrguer
│   ├── Erro404.jsx        # Estrutura principal da página de erro (número + vídeo)
│   └── BotaoVoltar.jsx    # Botão de retorno à página inicial
```

### Navbar

Navbar fixa no topo, com efeito de _glassmorphism_ (`backdrop-filter: blur`). Em telas menores, se transforma em um menu lateral (_off-canvas_) acionado por um botão hambúrguer, usando `useState` para controlar a abertura/fechamento.

### Erro404

Monta visualmente o "404" combinando dois elementos de texto (`.num`) com um vídeo em loop posicionado entre eles (`.videocrop`), usando `mix-blend-mode: multiply` para integrar o vídeo ao fundo da página.

### BotaoVoltar

Componente simples de botão estilizado, reutilizável, com efeito de hover.

## 📱 Responsividade

O layout foi construído com unidades relativas (`clamp()`, `vw`, `em`) para se adaptar fluidamente a diferentes tamanhos de tela, com uma media query dedicada para dispositivos móveis (`max-width: 768px`), ajustando desde o tamanho da tipografia até o comportamento do menu de navegação.

## 🚀 Como rodar o projeto localmente

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/nome-do-repositorio.git
cd nome-do-repositorio
```

Instale as dependências:

```bash
npm install
```

Rode o projeto em ambiente de desenvolvimento:

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173` (ou na porta indicada pelo terminal).

## 📌 Observações

Este é um projeto de estudo, criado com o objetivo de praticar React na época em que eu estava aprendendo a biblioteca. Podem existir pontos de melhoria em termos de estrutura e boas práticas — feedbacks são bem-vindos!

## 📄 Licença

Este projeto é livre para fins de estudo e aprendizado.
