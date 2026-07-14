# MG Odontologia Clínica e Estética

Projeto de desenvolvimento de um website institucional de alto padrão para a clínica **MG Odontologia Clínica e Estética**. O objetivo principal do site é transmitir confiança, sofisticação, acolhimento, tecnologia e cuidado humanizado, refletindo o ambiente premium da clínica através de um design limpo, minimalista e com fluidez.

---

## 💻 Tecnologias e Ferramentas

O projeto foi construído utilizando as mais modernas tecnologias de desenvolvimento web para garantir excelente performance, escalabilidade e acessibilidade:

- **[Next.js 15](https://nextjs.org/)** (App Router)
- **[React 19](https://react.dev/)**
- **[TypeScript](https://www.typescriptlang.org/)** para tipagem estática e segurança no código.
- **[Tailwind CSS v4](https://tailwindcss.com/)** para estilização utilitária ágil e design de interface fluído.
- **[Framer Motion](https://www.framer.com/motion/)** para micro-animações, transições suaves de scroll e efeitos dinâmicos.
- **[Lucide React](https://lucide.dev/)** para iconografia limpa e padronizada.
- **Next/Image** para carregamento otimizado de imagens e Lazy Loading.
- **SEO & Schema.org** integrados nativamente pelo `layout.tsx`.

## ✨ Funcionalidades e Características

- **Interface Premium**: Design elegante, clean e focado em sofisticação com efeito de glassmorphism e muito espaço em branco.
- **Animações Fluidas**: Elementos que aparecem conforme o usuário realiza a rolagem da página (Scroll Reveal), cards flutuantes e transições suaves.
- **100% Responsivo**: Layout perfeitamente adaptado para dispositivos móveis, tablets e desktops.
- **Alta Performance**: Estrutura otimizada visando notas acima de 95 no Lighthouse.
- **Componentização Modular**: Divisão lógica da aplicação em `Layout.tsx` (Navbar, Footer) e `Sections.tsx` (Hero, Diferenciais, Tratamentos, Galeria, FAQ, etc.).
- **Paleta de Cores e Tipografia Personalizadas**: Cores que transmitem calma e saúde (verde pastel e tons escuros para legibilidade) combinadas com as fontes `Poppins` e `Inter`.
- **Acessibilidade**: Estrutura baseada nas diretrizes WCAG com contrastes adequados.

## 🚀 Como rodar o projeto localmente

Siga o passo a passo abaixo para rodar a aplicação em seu ambiente de desenvolvimento:

1. **Pré-requisitos**: Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

2. **Instalação das dependências**:
   No terminal, navegue até a pasta raiz do projeto e execute:
   ```bash
   npm install
   ```

3. **Iniciando o servidor de desenvolvimento**:
   Após instalar as dependências, inicie o projeto rodando:
   ```bash
   npm run dev
   ```

4. **Acessando no navegador**:
   O projeto estará disponível no endereço: [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura de Diretórios Principal

- `public/`: Contém todas as imagens da galeria e recursos estáticos gerados com alto padrão.
- `src/app/`: Diretório do App Router do Next.js.
  - `page.tsx`: Página inicial montando todos os componentes.
  - `layout.tsx`: Configuração de Metadados (SEO), fontes e layout global.
  - `globals.css`: Arquivo CSS global configurando variáveis e tokens do Tailwind CSS v4.
- `src/components/`:
  - `Layout.tsx`: Componentes de estrutura base (Navbar, Rodapé, botões flutuantes).
  - `Sections.tsx`: Componentes das seções do site (Hero, Tratamentos, Avaliações, Sobre, etc.).

---

**Desenvolvido com excelência e foco em Experiência do Usuário (UX/UI).**
# MGOdonto
