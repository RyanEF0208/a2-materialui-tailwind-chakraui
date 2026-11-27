# Mini-laboratório A2: Material UI vs Tailwind CSS vs Chakra UI

A mesma tela da **SocialConnect**, a listagem de beneficiários, implementada três vezes em React: com Material UI, com Tailwind CSS e com Chakra UI. As três versões têm o mesmo escopo (busca textual, filtro por situação, tabela paginada e modal de detalhes) e usam exatamente a mesma lógica, para que a comparação de código, bundle size e experiência de desenvolvimento (DX) reflita apenas a biblioteca de UI.

**Equipe:** Higor Junior Quirino Almeida da Cruz, Pedro Daniel Freitas da Costa, Ryan Escane Francisco e João Vitor Carvalho de Souza.

## Pré-requisitos

- Node.js 20.19 ou superior (verifique com `node -v`)
- npm (já vem com o Node)

## Como executar (cerca de 5 minutos)

```bash
# 1. Instalar as dependências
npm install

# 2. Subir o servidor de desenvolvimento
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173). A página inicial tem links para as três versões:

| Versão | Endereço |
|---|---|
| Material UI | http://localhost:5173/mui.html |
| Tailwind CSS | http://localhost:5173/tailwind.html |
| Chakra UI | http://localhost:5173/chakra.html |

### Roteiro de teste (igual nas três versões)

1. Aguarde o carregamento: um indicador aparece por meio segundo, simulando a chamada à API.
2. Digite `joao` na busca: o resultado encontra "João Pedro Santos" mesmo sem acento.
3. Escolha **Pendente** em Situação: a contagem e a tabela se atualizam.
4. Use os botões de paginação para avançar e voltar.
5. Clique em **Ver detalhes** e feche o modal com ESC, com o botão Fechar e clicando fora dele.
6. Navegue só com o teclado (Tab, Shift+Tab, Enter, ESC) para comparar a acessibilidade.

## Como medir o bundle size

```bash
npm run lab
```

O comando gera o build de produção de cada versão separadamente (`dist/mui`, `dist/tailwind`, `dist/chakra` e `dist/baseline`), mede o tamanho com e sem gzip e conta as linhas de código da camada visual. O resultado aparece no terminal e é salvo em `docs/resultados-medicao.md`.

A versão **baseline** é React puro com a mesma lógica e sem biblioteca de UI. Subtraindo o tamanho dela do tamanho de cada versão, sobra o custo real da biblioteca.

## Estrutura do repositório

```
.
├── README.md                  # Este arquivo
├── index.html                 # Página inicial com links para as versões
├── mui.html / tailwind.html / chakra.html / baseline.html
├── vite.config.js             # Uma entrada por biblioteca; build isolado por "mode"
├── scripts/
│   └── medir-bundle.mjs       # Medição de bundle e linhas de código
├── src/
│   ├── shared/                # Lógica comum às três versões
│   │   ├── beneficiarios.js   # Dados fictícios dos beneficiários
│   │   ├── api.js             # Integração com a SocialConnect API (ou dados locais)
│   │   ├── useBeneficiarios.js# Hook: busca, filtro, paginação e modal
│   │   └── formatadores.js    # Datas, moeda, iniciais e normalização de texto
│   ├── mui/                   # Versão Material UI (App.jsx, tema.js, main.jsx)
│   ├── tailwind/              # Versão Tailwind CSS (App.jsx, index.css, main.jsx)
│   ├── chakra/                # Versão Chakra UI (App.jsx, tema.js, main.jsx)
│   └── baseline/              # React puro, referência para a medição
└── docs/
    ├── slides.pdf             # Slides da apresentação
    ├── relatorio.md           # Relatório técnico
    └── resultados-medicao.md  # Gerado por npm run lab
```

## Conexão com a SocialConnect API

Por padrão os dados são fictícios e locais, para o laboratório rodar em qualquer máquina. Para consumir a API real, crie um arquivo `.env` na raiz:

```
VITE_SOCIALCONNECT_API_URL=http://localhost:8080/api
```

A tela passa a chamar `GET {VITE_SOCIALCONNECT_API_URL}/beneficiarios`. O endpoint deve devolver uma lista de objetos com os campos usados em `src/shared/beneficiarios.js`.

## Versões utilizadas

React 19.2, Vite 7.3, Material UI 9.5, Tailwind CSS 4.3 e Chakra UI 3.38. As versões estão fixadas no `package.json` para que todos obtenham os mesmos resultados.

## Problemas comuns

- **`npm install` falha:** confira a versão do Node com `node -v`; precisa ser 20.19 ou superior.
- **Porta 5173 ocupada:** o Vite escolhe outra porta automaticamente e mostra o endereço no terminal.
- **`npm run medir` diz que a pasta não existe:** rode `npm run lab`, que faz o build antes de medir.
