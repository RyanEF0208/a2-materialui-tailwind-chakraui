import { BENEFICIARIOS } from "./beneficiarios.js";

const API_URL = import.meta.env.VITE_SOCIALCONNECT_API_URL;

export async function listarBeneficiarios() {
  if (API_URL) {
    const resposta = await fetch(`${API_URL}/beneficiarios`);
    if (!resposta.ok) {
      throw new Error(`A API respondeu ${resposta.status} ao listar beneficiários.`);
    }
    return resposta.json();
  }
  await new Promise((r) => setTimeout(r, 400));
  return BENEFICIARIOS;
}
