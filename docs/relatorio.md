# Relatório técnico: Material UI vs Tailwind CSS vs Chakra UI

**Avaliação A2 · Desenvolvimento Frontend**
**Equipe:** Higor Junior Quirino Almeida da Cruz, Pedro Daniel Freitas da Costa, Ryan Escane Francisco e João Vitor Carvalho de Souza.

## 1. Objetivo

Investigar as diferenças entre três abordagens de construção de interfaces em React (bibliotecas de componentes e framework utilitário) quanto a bundle size, customização, acessibilidade e curva de aprendizado, implementar a mesma tela de listagem de beneficiários com cada uma delas e justificar a escolha do Material UI para a SocialConnect.

## 2. Fundamentação

### 2.1 Material UI

Material UI é uma biblioteca de componentes React de código aberto que implementa o Material Design do Google. Seu objetivo é facilitar o desenvolvimento de interfaces com componentes reutilizáveis que já possuem estrutura, comportamento e estilo definidos, prontos para produção, e um conjunto de opções de personalização para construir um design system próprio sobre eles.

Principais características: componentes prontos, padronização visual, responsividade, temas personalizados (cores, tipografia, espaçamentos, bordas), integração específica com React e documentação extensa.

O pacote é maior do que soluções que oferecem apenas classes CSS, porque os componentes incluem funcionalidade, estilo e comportamento. A biblioteca suporta tree shaking e importação individual de componentes. A curva de aprendizado é moderada: exige conhecer React, as propriedades dos componentes, o sistema de temas e os mecanismos de personalização.

Vantagens apontadas pela documentação oficial: entrega mais rápida (mais de 2.500 colaboradores de código aberto), visual consistente por padrão, personalização ampla, colaboração facilitada entre desenvolvedores e designers (kits de design) e a maior comunidade de UI do ecossistema React, com história desde 2014.

### 2.2 Tailwind CSS

Tailwind CSS é um framework CSS utility-first: uma coleção de classes utilitárias de baixo nível combinadas diretamente no markup. Em vez de componentes prontos, oferece classes que controlam espaçamento, tipografia, cores, flexbox, grid, bordas e responsividade, sem que seja preciso escrever regras CSS para cada elemento.

Principais características: abordagem utility-first, flexibilidade visual (não impõe identidade), classes responsivas, estados interativos (hover, focus, active, disabled), compatibilidade com React, Angular, Vue e HTML puro, e produtividade por dispensar a criação de nomes de classes.

Vantagens: produtividade elevada, consistência visual por meio de tokens definidos na configuração, CSS final enxuto (só as classes usadas entram no build), personalização sem disputar com o framework, integração com qualquer stack e facilidade de refatoração por manter o estilo junto do markup.

### 2.3 Chakra UI

Chakra UI é um conjunto de componentes para React baseado em design system, que entrega estilos alinhados a padrões de design, acessibilidade, suporte a idiomas, animações e componentes prontos (modais, botões e outros). É descrito como fácil de usar e altamente personalizável.

Vantagens: agilidade no desenvolvimento com componentes completos, foco em acessibilidade (accessibility-first), tema global personalizável e menos código de estilização manual do que o Tailwind.

### 2.4 Diferença entre os três

A principal diferença entre as três ferramentas está no equilíbrio entre componentes prontos, liberdade visual e peso no projeto.

O **Material UI** entrega um catálogo amplo e robusto baseado no Material Design do Google, com acessibilidade e responsividade nativas, mas tem visual mais opinativo, maior curva de aprendizado para customizações avançadas e bundle mais pesado.

O **Chakra UI** aposta em simplicidade, acessibilidade padrão (com atributos ARIA) e flexibilidade, por não impor um design system fechado. Por outro lado, possui menos componentes que o MUI, comunidade menor e ressalvas quanto ao peso da instalação padrão e à instalação individual de componentes.

O **Tailwind CSS** é um framework CSS utility-first, e não uma biblioteca de componentes prontos. Dá controle total do design sem adicionar JavaScript ao bundle, mas exige criar ou acoplar componentes (por exemplo, com daisyUI), tem uma curva inicial para o modelo utilitário e pode deixar o JSX mais extenso.

## 3. Metodologia do mini-laboratório

A tela implementada é a listagem de beneficiários da SocialConnect, com o mesmo escopo nas três versões: cabeçalho, busca textual (nome, bairro, programa ou CPF, sem diferenciar acentos), filtro por situação (Ativo, Pendente, Inativo), contagem de resultados, tabela paginada com 8 itens por página, estados de carregamento, vazio e erro, e modal de detalhes da família.

Para que a comparação fosse justa, toda a lógica fica em `src/shared/useBeneficiarios.js`, um hook usado pelas três versões. Cada pasta (`src/mui`, `src/tailwind`, `src/chakra`) contém apenas a camada visual. Os mesmos dados fictícios, a mesma paleta (azul #2563eb e azul-noite #0f172a, do design system dos slides) e a mesma fonte do sistema foram usados nas três.

O bundle de cada versão é gerado em um build isolado (`vite build --mode <lib>`), de modo que o código de uma biblioteca nunca entra no bundle da outra. Uma quarta versão, o **baseline**, contém React e a mesma lógica sem biblioteca de UI. A diferença entre cada versão e o baseline é o custo da biblioteca. Tudo isso é automatizado por `npm run lab`.

Versões medidas: React 19.2.9, Vite 7.3.8, Material UI 9.5.0, Tailwind CSS 4.3.4 e Chakra UI 3.38.0.

## 4. Resultados

### 4.1 Bundle size (build de produção, JS + CSS)

| Versão | Total (kB) | Total gzip (kB) | Custo da biblioteca, gzip (kB) |
|---|---|---|---|
| Baseline (React puro) | 191,6 | 60,8 | referência |
| Material UI | 488,0 | 154,8 | **94,1** |
| Tailwind CSS | 211,8 | 66,5 | **5,7** |
| Chakra UI | 540,4 | 153,8 | **93,1** |

O Tailwind adiciona menos de 6 kB gzip, quase todo em CSS estático (3,8 kB), porque não tem runtime JavaScript: as classes são resolvidas no build e só as utilizadas entram no arquivo final. Material UI e Chakra UI ficaram praticamente empatados, ambos perto de 94 kB gzip, pois carregam componentes com comportamento (foco, teclado, portais, animações) e um motor de estilização em tempo de execução (Emotion).

Um achado do laboratório: no Chakra UI v3 os componentes de Dialog e Pagination são construídos sobre o Ark UI/Zag.js (máquinas de estado), o que deixou a versão Chakra tão pesada quanto a MUI, contrariando a ideia de que o Chakra é sempre mais leve. Isso confirma a ressalva citada na seção 2.4 sobre o peso da instalação padrão.

### 4.2 Código e experiência de desenvolvimento (DX)

| Critério | Material UI | Tailwind CSS | Chakra UI |
|---|---|---|---|
| Linhas do App.jsx | 159 | 220 | 205 |
| Linhas da pasta (App + tema + CSS + main) | 205 | 243 | 257 |
| Paginação | Pronta (`TablePagination`), traduzida pelo locale `ptBR` | Escrita do zero | Lógica pronta (`Pagination`), botões montados por nós |
| Modal | Pronto (`Dialog`) | `<dialog>` nativo controlado por `useEffect` | Pronto (`Dialog`, API composta) |
| Ligação rótulo/campo | Automática (`TextField`) | Manual (`htmlFor` + `id`) | Automática (`Field`) |
| Estilização | Prop `sx` e tema | Classes utilitárias | Style props (`bg`, `px`, `hideBelow`) |
| Customização do tema | `createTheme` em JS | `@theme` em CSS | `createSystem` com tokens |

O MUI produziu o menor código de tela porque mais coisas vêm prontas: um `TextField select` substitui rótulo, campo e menu, e um `TablePagination` substitui toda a navegação de páginas. O Tailwind teve o JSX mais extenso, com cadeias longas de classes e componentes auxiliares (`Selo`, `Paginacao`, `ModalDetalhes`) escritos à mão. O Chakra ficou no meio no App.jsx, mas sua pasta é a maior porque o tema exige declarar tokens semânticos para que a paleta personalizada funcione em todos os componentes.

### 4.3 Acessibilidade

| Recurso | Material UI | Tailwind CSS | Chakra UI |
|---|---|---|---|
| Foco preso no modal e ESC | Pronto | Fornecido pelo `<dialog>` nativo | Pronto |
| Retorno do foco ao fechar | Pronto | Fornecido pelo `<dialog>` nativo | Pronto |
| Clique fora fecha | Pronto | Implementado manualmente | Pronto |
| Rótulos associados aos campos | Pronto | Manual | Pronto |
| Indicador visível de foco | Pronto | Classes `focus-visible` em cada elemento | Pronto |
| Nomes acessíveis da paginação | Prontos e traduzidos | Manuais (`aria-label`) | Manuais nos botões de ícone |
| Anúncio da contagem | `role="status"` (nosso) | `role="status"` (nosso) | `role="status"` (nosso) |

Na versão Tailwind cada um desses pontos é responsabilidade do desenvolvedor. Se alguém esquecer o `htmlFor` ou as classes de foco, nada avisa: o resultado parece correto visualmente e falha para quem usa leitor de tela ou teclado. Nas bibliotecas de componentes, esse comportamento já vem implementado e testado.

## 6. Justificativa do Material UI para a SocialConnect

A SocialConnect atende beneficiários de programas sociais, um público com grande diversidade de idade, escolaridade e condições de acesso, incluindo pessoas com deficiência. Por isso a acessibilidade é requisito, não opcional. O Material UI entrega navegação por teclado, foco gerenciado em modais, rótulos associados e atributos WAI-ARIA sem depender da disciplina de cada desenvolvedor, como o laboratório mostrou na comparação com a versão Tailwind.

A plataforma é composta principalmente por telas administrativas com tabelas, filtros, formulários e diálogos. O MUI tem esses componentes prontos e traduzidos para português (locale `ptBR`), o que resultou no menor código de tela do laboratório. O tema centralizado com `createTheme` garante consistência visual entre telas feitas por pessoas diferentes da equipe, e a biblioteca tem tipagem TypeScript madura, comunidade grande e manutenção desde 2014, o que reduz o risco de longo prazo.

O custo é o bundle: cerca de 94 kB gzip a mais que o baseline, contra 6 kB do Tailwind. Para um painel usado por equipes de assistência social, carregado uma vez e usado por longos períodos, esse custo é aceitável diante do ganho em acessibilidade, velocidade de desenvolvimento e padronização. Ele pode ser reduzido com divisão de código por rota (`React.lazy`), carregando cada tela apenas quando acessada. O Chakra UI ofereceria acessibilidade semelhante, mas, na versão atual, não teve vantagem de bundle sobre o MUI e possui catálogo e comunidade menores.

## 8. Referências

- MUI. Material UI: Getting started. Disponível em: https://mui.com/material-ui/getting-started/
- LOCAWEB. Tailwind CSS: o que é, para que serve e como usar. Disponível em: https://www.locaweb.com.br/blog/temas/codigo-aberto/tailwind-css-o-que-e-para-que-serve-e-como-usar/
- DEV COMMUNITY. Introdução ao Chakra UI no CrazyStack Next.js. Disponível em: https://dev.to/devdoido/introducao-ao-chakra-ui-no-crazystack-nextjs-17f6
- Tailwind CSS. Documentação oficial (diretiva `@theme`). Disponível em: https://tailwindcss.com/docs
- Chakra UI. Documentação oficial v3. Disponível em: https://chakra-ui.com/docs
