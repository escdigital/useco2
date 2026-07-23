import { useState } from "react";
import AvisoLegal from "./components/AvisoLegal";
import PegadaCalculadora from "./components/PegadaCalculadora";
import SequestroCalculadora from "./components/SequestroCalculadora";
import ComparadorMunicipios from "./components/ComparadorMunicipios";
import IJSACalculadora from "./components/IJSACalculadora";

const ABAS = [
  { id: "pegada", label: "Pegada individual", Componente: PegadaCalculadora },
  { id: "sequestro", label: "Sequestro por município", Componente: SequestroCalculadora },
  { id: "comparador", label: "Comparador de municípios", Componente: ComparadorMunicipios },
  { id: "ijsa", label: "Justiça Socioambiental (IJSA)", Componente: IJSACalculadora },
];

export default function App() {
  const [abaId, setAbaId] = useState("comparador");
  const aba = ABAS.find((a) => a.id === abaId);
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

      <div className="flex gap-2 mb-6 flex-wrap justify-center">
        {ABAS.map((a) => (
          <button
            key={a.id}
            onClick={() => setAbaId(a.id)}
            className={`px-4 py-2 rounded-lg border font-semibold ${
              abaId === a.id
                ? "bg-green-700 text-white border-green-700"
                : "bg-white text-green-700 border-green-300"
            }`}
          >
            {a.label}
          </button>
        ))}
      </div>

      <Componente />
    </div>
  );
}
