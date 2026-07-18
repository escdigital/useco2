import { useState } from "react";
import municipios from "../../data/municipios.json";
import biomas from "../../data/biomas_sequestro.json";
import StatusDado from "./StatusDado";

const CENARIOS = [
  { id: "conservador", label: "Conservador" },
  { id: "medio", label: "Médio" },
  { id: "otimista", label: "Otimista" },
];

export default function SequestroCalculadora() {
  const [municipioId, setMunicipioId] = useState(municipios[0].id);
  const [cobertura, setCobertura] = useState(30);
  const [cenarioId, setCenarioId] = useState("medio");

  const municipio = municipios.find((m) => m.id === municipioId);
  const bioma = biomas[municipio.bioma];
  const cenario = bioma.cenarios[cenarioId] || bioma.cenarios.conservador;

  const areaHa = municipio.area_km2.valor * 100;
  const areaVegetadaHa = areaHa * (cobertura / 100);
  const sequestroAnualTon = areaVegetadaHa * cenario.valor_tco2_ha_ano;

  return (
    <div className="bg-white shadow-lg p-6 rounded-xl w-full max-w-md">
      <h2 className="text-lg font-bold mb-1">Sequestro de carbono por município</h2>
      <p className="text-xs text-gray-500 mb-4">
        Estimativa de remoção de CO₂ pela vegetação nativa remanescente, por bioma predominante.
      </p>

      <label className="block font-semibold mb-2">Município</label>
      <select
        value={municipioId}
        onChange={(e) => setMunicipioId(e.target.value)}
        className="p-2 border rounded w-full mb-4"
      >
        {municipios.map((m) => (
          <option key={m.id} value={m.id}>
            {m.nome} / {m.uf}
          </option>
        ))}
      </select>

      <div className="text-sm bg-gray-50 border rounded p-3 mb-4">
        <p>
          Bioma predominante: <strong>{bioma.nome}</strong>
        </p>
        <p>
          Área territorial: <strong>{municipio.area_km2.valor.toLocaleString("pt-BR")} km²</strong>{" "}
          <StatusDado status={municipio.area_km2.status} />
        </p>
        {municipio.observacao && (
          <p className="text-xs text-gray-500 mt-2 italic">{municipio.observacao}</p>
        )}
      </div>

      <label className="block font-semibold mb-2">
        Cobertura de vegetação nativa remanescente: {cobertura}%
      </label>
      <input
        type="range"
        min="0"
        max="100"
        value={cobertura}
        onChange={(e) => setCobertura(Number(e.target.value))}
        className="w-full mb-1"
      />
      <p className="text-xs text-gray-500 mb-4">
        Valor ilustrativo e ajustável — pendente de confirmação por dado oficial (MapBiomas / SICAR /
        IBAMA). Ajuste conforme o dado territorial disponível para o município.
      </p>

      <label className="block font-semibold mb-2">Cenário de taxa de sequestro</label>
      <div className="flex gap-2 mb-2">
        {CENARIOS.map((c) => (
          <button
            key={c.id}
            onClick={() => setCenarioId(c.id)}
            className={`flex-1 px-2 py-1 rounded border text-sm ${
              cenarioId === c.id
                ? "bg-green-600 text-white border-green-600"
                : "bg-white text-gray-700 border-gray-300"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-500 mb-4">
        {cenario.valor_tco2_ha_ano} tCO₂/ha/ano — {cenario.descricao}. Fonte: {cenario.fonte}.
      </p>

      <div className="mt-4 bg-green-50 border border-green-200 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Área com vegetação nativa considerada</p>
        <p className="font-semibold mb-2">{areaVegetadaHa.toLocaleString("pt-BR", { maximumFractionDigits: 0 })} ha</p>
        <p className="text-sm text-gray-600">Sequestro anual estimado</p>
        <p className="text-2xl font-bold text-green-700">
          {sequestroAnualTon.toLocaleString("pt-BR", { maximumFractionDigits: 0 })} tCO₂/ano
        </p>
        <p className="text-xs text-gray-500 mt-2">
          <StatusDado status="estimado" /> Estimativa metodológica — não constitui inventário oficial de
          remoções nem crédito de carbono.
        </p>
      </div>
    </div>
  );
}
