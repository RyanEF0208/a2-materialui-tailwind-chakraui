import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { useBeneficiarios } from "../shared/useBeneficiarios.js";
import { formatarData } from "../shared/formatadores.js";

function App() {
  const lista = useBeneficiarios();
  return (
    <main>
      <h1>Beneficiários (baseline sem biblioteca de UI)</h1>
      <input value={lista.busca} onChange={(e) => lista.setBusca(e.target.value)} aria-label="Buscar" />
      <ul>
        {lista.itensDaPagina.map((b) => (
          <li key={b.id}>
            {b.nome} · {b.status} · {formatarData(b.dataCadastro)}
          </li>
        ))}
      </ul>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
