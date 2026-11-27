import { useEffect, useMemo, useState } from "react";
import { listarBeneficiarios } from "./api.js";
import { normalizar } from "./formatadores.js";

export const OPCOES_STATUS = ["Todos", "Ativo", "Pendente", "Inativo"];

export function useBeneficiarios({ porPagina = 8 } = {}) {
  const [dados, setDados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const [busca, setBuscaState] = useState("");
  const [status, setStatusState] = useState("Todos");
  const [pagina, setPagina] = useState(0);
  const [selecionado, setSelecionado] = useState(null);

  useEffect(() => {
    let ativo = true;
    listarBeneficiarios()
      .then((lista) => ativo && setDados(lista))
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false));
    return () => {
      ativo = false;
    };
  }, []);

  const setBusca = (valor) => {
    setBuscaState(valor);
    setPagina(0);
  };
  const setStatus = (valor) => {
    setStatusState(valor);
    setPagina(0);
  };

  const filtrados = useMemo(() => {
    const termo = normalizar(busca.trim());
    return dados.filter((b) => {
      const combinaStatus = status === "Todos" || b.status === status;
      const combinaBusca =
        !termo ||
        normalizar(b.nome).includes(termo) ||
        normalizar(b.bairro).includes(termo) ||
        normalizar(b.programa).includes(termo) ||
        b.cpf.includes(termo);
      return combinaStatus && combinaBusca;
    });
  }, [dados, busca, status]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / porPagina));
  const itensDaPagina = filtrados.slice(pagina * porPagina, (pagina + 1) * porPagina);

  return {
    carregando,
    erro,
    busca,
    setBusca,
    status,
    setStatus,
    pagina,
    setPagina,
    porPagina,
    totalPaginas,
    total: filtrados.length,
    itensDaPagina,
    selecionado,
    abrirDetalhes: setSelecionado,
    fecharDetalhes: () => setSelecionado(null),
  };
}
