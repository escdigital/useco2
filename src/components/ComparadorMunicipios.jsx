import { useState, useMemo } from "react";
import municipios from "../../data/municipios.json";
import biomas from "../../data/biomas_sequestro.json";
import StatusDado from "./StatusDado";

const PEGADA_PER_CAPITA_OPCOES = [
  { id: "liquida", valor: 8.1, label: "Líquida nacional (8,1 tCO₂e)" },
  { id: "sem_uso_terra", valor: 6.1, label: "Sem mudança de uso da terra (6,1 tCO₂e)" },
  { id: "bruta", valor: 11.3, label: "Bruta nacional (11,3 tCO₂e)" },
];

const CENARIOS = [
  { id: "conservador", label: "Conservador" },
  { id: "medio", label: "Médio" },
  { id: "otimista", label: "Otimista" },
];

function formatNum(n, casas = 0) {
  return n.toLocaleString("pt-BR", { maximumFractionDigits: casas });
}

export default function ComparadorMunicipios() {
  const [pegadaOpcaoId, setPegadaOpcaoId] = useState("sem_uso_terra");
  const [cobertura, setCobertura] = useState(30);
  const [cenarioId, setCenarioId] = useState("medio");

  const pegadaOpcao = PEGADA_PER_CAPITA_OPCOES.find((o) => o.id === pegadaOpcaoId);

  const linhas = useMemo(() => {
    return municipios.map((m) => {
      const bioma = biomas[m.bioma];
      const cenario = bioma.cenarios[cenarioId] || bioma.cenarios.conservador;
      const areaHa = m.area_km2.valor * 100;
      const sequestro = areaHa * (cobertura / 100) * cenario.valor_tco2_ha_ano;
      const pegada = m.populacao.valor * pegadaOpcao.valor;
      const saldo = sequestro - pegada;
      return { ...m, bioma, sequestro, pegada, saldo };
    }).sort((a, b) => b.saldo - a.saldo);
  }, [pegadaOpcaoId, cobertura, cenarioId]);

  const maxAbs = Math.max(...linhas.map((l) => Math.max(l.pegada, l.sequestro)), 1);

  return (
    <div className="bg-white shadow-lg p-6 rounded-xl w-full max-w-4xl">
      <h2 className="text-lg font-bold mb-1">Comparador: pegada x sequestro por município</h2>
      <p className="text-xs text-gray-500 mb-4">
        Confronta a pegada de carbono estimada da população com o sequestro estimado da vegetação nativa
        remanescente, para os municípios-piloto do projeto.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-4 text-sm">
        <div>
          <label className="block font-semibold mb-1">Pegada per capita (base nacional SEEG 2023)</label>
          <select
            value={pegadaOpcaoId}
            onChange={(e) => setPegadaOpcaoId(e.target.value)}
            className="p-2 border rounded w-full"
          >
            {PEGADA_PER_CAPITA_OPCOES.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold mb-1">Cobertura vegetal nativa: {cobertura}%</label>
          <input
            type="range"
            min="0"
            max="100"
            value={cobertura}
            onChange={(e) => setCobertura(Number(e.target.value))}
            className="w-full mt-3"
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Cenário de sequestro</label>
          <div className="flex gap-1">
            {CENARIOS.map((c) => (
              <button
                key={c.id}
                onClick={() => setCenarioId(c.id)}
                className={`flex-1 px-2 py-1 rounded border text-xs ${
                  cenarioId === c.id
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500 mb-4">
        <StatusDado status="estimado" /> Pegada = população (IBGE, Censo 2022) × pegada per capita nacional
        (SEEG, Relatório Analítico 2024) — aplicação top-down, não substitui inventário municipal de Escopos
        1-3. Cobertura vegetal é valor ilustrativo/ajustável, pendente de confirmação por MapBiomas/SICAR
        para cada município.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2 pr-2">Município</th>
              <th className="py-2 pr-2">Bioma</th>
              <th className="py-2 pr-2">Pegada x Sequestro (tCO₂/ano)</th>
              <th className="py-2 pr-2">Saldo</th>
              <th className="py-2 pr-2">PIB per capita</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map((l) => (
              <tr key={l.id} className="border-b align-top">
                <td className="py-2 pr-2 font-semibold whitespace-nowrap">
                  {l.nome}/{l.uf}
                </td>
                <td className="py-2 pr-2 whitespace-nowrap">{l.bioma.nome}</td>
                <td className="py-2 pr-2 w-64">
                  <div className="flex items-center gap-1 mb-1">
                    <div
                      className="h-3 bg-red-400 rounded"
                      style={{ width: `${(l.pegada / maxAbs) * 160}px` }}
                      title={`Pegada: ${formatNum(l.pegada)} tCO₂/ano`}
                    />
                    <span className="text-xs text-red-700">{formatNum(l.pegada)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div
                      className="h-3 bg-green-500 rounded"
                      style={{ width: `${(l.sequestro / maxAbs) * 160}px` }}
                      title={`Sequestro: ${formatNum(l.sequestro)} tCO₂/ano`}
                    />
                    <span className="text-xs text-green-700">{formatNum(l.sequestro)}</span>
                  </div>
                </td>
                <td className={`py-2 pr-2 font-semibold ${l.saldo >= 0 ? "text-green-700" : "text-red-700"}`}>
                  {l.saldo >= 0 ? "+" : ""}
                  {formatNum(l.saldo)}
                </td>
                <td className="py-2 pr-2 whitespace-nowrap">
                  {l.pib_per_capita.valor ? (
                    <>R$ {formatNum(l.pib_per_capita.valor, 2)}</>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}{" "}
                  <StatusDado status={l.pib_per_capita.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        Leitura sugerida: municípios com saldo positivo e PIB per capita ainda modesto (ex.: Patos/PB, no
        bioma Caatinga) evidenciam potencial de desenvolvimento eco-produtivo e eco-eficiente ainda não
        contabilizado nas métricas econômicas usuais — a comparação não implica causalidade, apenas
        evidencia uma lacuna de mensuração a ser investigada com dados oficiais completos.
      </p>
    </div>
  );
}
