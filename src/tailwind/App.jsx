import { useEffect, useRef } from "react";
import { useBeneficiarios, OPCOES_STATUS } from "../shared/useBeneficiarios.js";
import { formatarData, formatarMoeda, iniciais } from "../shared/formatadores.js";

const ESTILO_STATUS = {
  Ativo: "border-green-600 text-green-700 bg-green-50",
  Pendente: "border-amber-500 text-amber-800 bg-amber-50",
  Inativo: "border-slate-400 text-slate-600 bg-slate-50",
};

const FOCO = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-600";

function Selo({ status }) {
  return (
    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${ESTILO_STATUS[status]}`}>
      {status}
    </span>
  );
}

export default function App() {
  const lista = useBeneficiarios();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-noite">
      <header className="bg-noite text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <span className="font-bold">SocialConnect</span>
          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200">Versão Tailwind CSS</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="mb-2 text-[1.75rem] font-bold">Beneficiários</h1>
        <p className="mb-6 text-slate-600">
          Consulte os cadastros, filtre pela situação e abra os detalhes de cada família.
        </p>

        <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-1 flex-col gap-1">
            <label htmlFor="busca" className="text-sm font-medium text-slate-700">Buscar</label>
            <input
              id="busca"
              type="search"
              placeholder="Nome, bairro, programa ou CPF"
              value={lista.busca}
              onChange={(e) => lista.setBusca(e.target.value)}
              className={`rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-400 hover:border-slate-400 ${FOCO}`}
            />
          </div>
          <div className="flex flex-col gap-1 sm:w-48">
            <label htmlFor="status" className="text-sm font-medium text-slate-700">Situação</label>
            <select
              id="status"
              value={lista.status}
              onChange={(e) => lista.setStatus(e.target.value)}
              className={`rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm hover:border-slate-400 ${FOCO}`}
            >
              {OPCOES_STATUS.map((op) => (
                <option key={op} value={op}>{op}</option>
              ))}
            </select>
          </div>
          <p role="status" className="whitespace-nowrap text-slate-600 sm:pb-2">
            {lista.total} {lista.total === 1 ? "beneficiário" : "beneficiários"}
          </p>
        </div>

        {lista.erro && (
          <p role="alert" className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-800">{lista.erro}</p>
        )}

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Lista de beneficiários</caption>
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Beneficiário</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Programa</th>
                  <th scope="col" className="hidden px-4 py-3 font-semibold md:table-cell">Bairro</th>
                  <th scope="col" className="hidden px-4 py-3 font-semibold md:table-cell">Cadastro</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Situação</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {lista.carregando && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center">
                      <span
                        role="progressbar"
                        aria-label="Carregando beneficiários"
                        className="inline-block size-7 animate-spin rounded-full border-3 border-marca-100 border-t-marca-600 motion-reduce:animate-none"
                      />
                    </td>
                  </tr>
                )}

                {!lista.carregando && lista.total === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-500">
                      Nenhum beneficiário encontrado. Ajuste a busca ou escolha outra situação.
                    </td>
                  </tr>
                )}

                {lista.itensDaPagina.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-marca-600 text-sm font-medium text-white">
                          {iniciais(b.nome)}
                        </span>
                        <div>
                          <p className="font-semibold">{b.nome}</p>
                          <p className="text-[13px] text-slate-500">CPF {b.cpf}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{b.programa}</td>
                    <td className="hidden px-4 py-3 md:table-cell">{b.bairro}</td>
                    <td className="hidden px-4 py-3 md:table-cell">{formatarData(b.dataCadastro)}</td>
                    <td className="px-4 py-3"><Selo status={b.status} /></td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => lista.abrirDetalhes(b)}
                        aria-label={`Ver detalhes de ${b.nome}`}
                        className={`rounded-md px-3 py-1.5 font-semibold text-marca-600 hover:bg-marca-50 ${FOCO}`}
                      >
                        Ver detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Paginacao lista={lista} />
        </div>
      </main>

      <ModalDetalhes b={lista.selecionado} onFechar={lista.fecharDetalhes} />
    </div>
  );
}

function Paginacao({ lista }) {
  const inicio = lista.total === 0 ? 0 : lista.pagina * lista.porPagina + 1;
  const fim = Math.min((lista.pagina + 1) * lista.porPagina, lista.total);
  const botao = `rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 ${FOCO}`;

  return (
    <nav aria-label="Paginação" className="flex items-center justify-end gap-3 border-t border-slate-200 px-4 py-3 text-sm text-slate-600">
      <span>{inicio}–{fim} de {lista.total}</span>
      <button
        type="button"
        className={botao}
        onClick={() => lista.setPagina(lista.pagina - 1)}
        disabled={lista.pagina === 0}
        aria-label="Página anterior"
      >
        ‹
      </button>
      <button
        type="button"
        className={botao}
        onClick={() => lista.setPagina(lista.pagina + 1)}
        disabled={lista.pagina >= lista.totalPaginas - 1}
        aria-label="Próxima página"
      >
        ›
      </button>
    </nav>
  );
}

function ModalDetalhes({ b, onFechar }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (b && !dialogo.open) dialogo.showModal();
    if (!b && dialogo.open) dialogo.close();
  }, [b]);

  const campos = b
    ? [
        ["CPF", b.cpf],
        ["NIS", b.nis],
        ["Programa", b.programa],
        ["Bairro", b.bairro],
        ["Pessoas na família", b.membrosFamilia],
        ["Renda per capita", formatarMoeda(b.rendaPerCapita)],
        ["Telefone", b.telefone],
        ["Cadastrado em", formatarData(b.dataCadastro)],
      ]
    : [];

  return (
    <dialog
      ref={ref}
      onClose={onFechar}
      onClick={(e) => e.target === ref.current && onFechar()}
      aria-labelledby="titulo-modal"
      className="m-auto w-[min(36rem,calc(100%-2rem))] rounded-xl p-0 text-noite shadow-xl backdrop:bg-slate-900/50"
    >
      {b && (
        <>
          <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-4">
            <h2 id="titulo-modal" className="text-lg font-semibold">{b.nome}</h2>
            <Selo status={b.status} />
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 px-6 py-5">
            {campos.map(([rotulo, valor]) => (
              <div key={rotulo} className="contents">
                <dt className="text-slate-500">{rotulo}</dt>
                <dd className="font-medium">{valor}</dd>
              </div>
            ))}
          </dl>
          <div className="flex justify-end border-t border-slate-200 px-6 py-3">
            <button type="button" onClick={onFechar} className={`rounded-md px-4 py-2 font-semibold text-marca-600 hover:bg-marca-50 ${FOCO}`}>
              Fechar
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
