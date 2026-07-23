import { useState } from "react";
import AvisoLegal from "./components/AvisoLegal";
import PegadaCalculadora from "./components/PegadaCalculadora";
import SequestroCalculadora from "./components/SequestroCalculadora";
import ComparadorMunicipios from "./components/ComparadorMunicipios";
import IJSACalculadora from "./components/IJSACalculadora";
import DossieTerritorial from "./components/DossieTerritorial";
import LivroRazaoTerritorial from "./components/LivroRazaoTerritorial";
import SAERArquitetura from "./components/SAERArquitetura";

const GRUPOS = [
  {
    nome: "Carbono e justiça climática",
    abas: [
      { id: "pegada", label: "Pegada individual", Componente: PegadaCalculadora },
      { id: "sequestro", label: "Sequestro por município", Componente: SequestroCalculadora },
      { id: "comparador", label: "Comparador de municípios", Componente: ComparadorMunicipios },
      { id: "ijsa", label: "Justiça Socioambiental (IJSA)", Componente: IJSACalculadora },
    ],
  },
  {
    nome: "Território (SAER)",
    abas: [
      { id: "saer", label: "Arquitetura SAER", Componente: SAERArquitetura },
      { id: "dossie", label: "Dossiê Territorial", Componente: DossieTerritorial },
      { id: "lrt", label: "Livro-Razão Territorial", Componente: LivroRazaoTerritorial },
    ],
  },
];

const TODAS_ABAS = GRUPOS.flatMap((g) => g.abas);

export default function App() {
  const [abaId, setAbaId] = useState("comparador");
  const aba = TODAS_ABAS.find((a) => a.id === abaId);
  const Componente = aba.Componente;

  return (
    <div className="min-h-screen flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-green-700 mb-2 text-center">
        🌱 USECO₂ - Pegada x Sequestro de Carbono
      </h1>
      <p className="text-sm text-gray-600 mb-4 text-center max-w-2xl">
        Projeto USECO₂ Justiça Carbono Zero — cooperação técnica não onerosa, metodológica e diagnóstica.
      </p>

      <AvisoLegal />

      <div className="mb-6 w-full max-w-4xl">
        {GRUPOS.map((g) => (
          <div key={g.nome} className="mb-2">
            <p className="text-xs uppercase tracking-wide text-gray-400 font-semibold mb-1 text-center">
              {g.nome}
            </p>
            <div className="flex gap-2 flex-wrap justify-center">
              {g.abas.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setAbaId(a.id)}
                  className={`px-4 py-2 rounded-lg border font-semibold text-sm ${
                    abaId === a.id
                      ? "bg-green-700 text-white border-green-700"
                      : "bg-white text-green-700 border-green-300"
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Componente />
    </div>
  );
}
