export const STATUS = {
  ATIVO: "Ativo",
  PENDENTE: "Pendente",
  INATIVO: "Inativo",
};

export const PROGRAMAS = [
  "Cesta Básica",
  "Auxílio Aluguel",
  "Bolsa Qualificação",
  "Auxílio Gás",
  "Apoio ao Idoso",
];

const NOMES = [
  "Ana Beatriz Souza", "Carlos Eduardo Lima", "Maria das Graças Oliveira", "João Pedro Santos",
  "Fernanda Alves Rocha", "Luiz Henrique Costa", "Juliana Ferreira", "Antônio Carlos Pereira",
  "Patrícia Gomes", "Rafael Martins", "Sebastiana Ribeiro", "Marcos Vinícius Araújo",
  "Luciana Barbosa", "José Aparecido Silva", "Camila Nascimento", "Raimundo Nonato Dias",
  "Tatiane Moreira", "Gabriel Cardoso", "Francisca Lopes", "Diego Carvalho",
  "Aline Teixeira", "Benedito Mendes", "Renata Correia", "Paulo Sérgio Freitas",
  "Vanessa Pinto", "Edson Rodrigues", "Cláudia Monteiro", "Thiago Batista",
  "Rosângela Cunha", "Vitor Hugo Ramos", "Daniela Castro", "Severino Andrade",
];

const BAIRROS = [
  "Centro", "Jardim Primavera", "Vila Esperança", "Parque São Jorge",
  "Conjunto Habitacional", "Vila Nova", "Jardim das Flores",
];

function geradorComSemente(semente) {
  let s = semente;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const aleatorio = geradorComSemente(42);
const escolher = (lista) => lista[Math.floor(aleatorio() * lista.length)];
const digitos = (n) => Array.from({ length: n }, () => Math.floor(aleatorio() * 10)).join("");

function gerarStatus() {
  const r = aleatorio();
  if (r < 0.6) return STATUS.ATIVO;
  if (r < 0.82) return STATUS.PENDENTE;
  return STATUS.INATIVO;
}

function gerarData() {
  const mes = 1 + Math.floor(aleatorio() * 10);
  const dia = 1 + Math.floor(aleatorio() * 28);
  return `2026-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

export const BENEFICIARIOS = NOMES.map((nome, i) => ({
  id: i + 1,
  nome,
  cpf: `***.${digitos(3)}.${digitos(3)}-**`,
  nis: digitos(11),
  programa: escolher(PROGRAMAS),
  bairro: escolher(BAIRROS),
  membrosFamilia: 1 + Math.floor(aleatorio() * 6),
  rendaPerCapita: Math.round(80 + aleatorio() * 520),
  telefone: `(17) 9${digitos(4)}-${digitos(4)}`,
  dataCadastro: gerarData(),
  status: gerarStatus(),
}));
