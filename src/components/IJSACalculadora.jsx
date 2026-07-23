import { useMemo, useState } from "react";
import municipios from "../../data/municipios.json";
import biomas from "../../data/biomas_sequestro.json";
import ijsaConfig from "../../data/ijsa.json";
import StatusDado from "./StatusDado";

const CENARIOS = [
  { id: "conservador", label: "Conservador" },
  { id: "medio", label: "Médio" },
  { id: "otimista", label: "Otimista" },
];

const SEQUESTRO_REF_TETO_TCO2_HA_ANO = 15;

function classificarFila(ijsa) {
  if (ijsa === null) return null;
  return ijsaConfig.filas_prioridade.find((f) => ijsa >= f.faixa_min && ijsa < f.faixa_max) || null;
}

export default function IJSACalculadora() {
  const [municipioId, setMunicipioId] = useState(municipios[0].id);
  const [carAtivo, setCarAtivo] = useState(false);
  const [cobertura, setCobertura] = useState(30);
  const [cenarioId, setCenarioId] = useState("medio");
  const [dimensoes, setDimensoes] = useState(
    Object.fromEntries(ijsaConfig.dimensoes_rsg.map((d) => [d.id, 3]))
  );

  const municipio = municipios.find((m) => m.id === municipioId);
  const bioma = biomas[municipio.bioma];
  const cenario = bioma.cenarios[cenarioId] || bioma.cenarios.conservador;

  const { vsaIndex, rsgIndex, ijsa, fila, elegivel, motivosInelegibilidade } = useMemo(() => {
    const sequestroNorm = Math.min(
      100,
      (cenario.valor_tco2_ha_ano / SEQUESTRO_REF_TETO_TCO2_HA_ANO) * 100
    );
    const vsa = 0.7 * cobertura + 0.3 * sequestroNorm;

    const valores = Object.values(dimensoes);
    const rsg = (valores.reduce((a, b) => a + b, 0) / valores.length) * 10;

    const indice = vsa > 0 ? rsg / vsa : null;
    const filaAtual = classificarFila(indice);

    const motivos = [];
    if (cobertura <= ijsaConfig.elegibilidade.cobertura_vegetal_nativa_minima_pct) {
      motivos.push(`cobertura vegetal nativa ≤ ${ijsaConfig.elegibilidade.cobertura_vegetal_nativa_minima_pct}%`);
    }
    if (!carAtivo) {
      motivos.push("CAR não confirmado como ativo");
    }
    if (indice === null || indice >= ijsaConfig.elegibilidade.ijsa_maximo) {
      motivos.push(`IJSA ≥ ${ijsaConfig.elegibilidade.ijsa_maximo}`);
    }

    return {
      vsaIndex: vsa,
      rsgIndex: rsg,
      ijsa: indice,
      fila: filaAtual,
      elegivel: motivos.length === 0,
      motivosInelegibilidade: motivos,
    };
  }, [cobertura, cenario, dimensoes, carAtivo]);

  const setDimensao = (id, valor) => setDimensoes((prev) => ({ ...prev, [id]: valor }));

  return (
    <div className="bg-white shadow-lg p-6 rounded-xl w-full max-w-4xl">
      <h2 className="text-lg font-bold mb-1">IJSA — Índice de Justiça Socioambiental</h2>
      <p className="text-xs text-gray-500 mb-4">
        Simulador do Protocolo IJSA-BRB: IJSA = RSG (Retorno Socioeconômico ao Guardião) / VSA
        (Valor dos Serviços Ambientais). Quanto menor o IJSA, maior a dívida socioambiental
        acumulada com quem conserva o território.
      </p>

      <div className="bg-amber-50 border border-amber-300 text-amber-900 text-sm rounded-lg p-4 mb-4">
        <StatusDado status="estimado" />{" "}
        {ijsaConfig.status_metodologico}
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <div>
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

          <label className="flex items-center gap-2 mb-4 text-sm">
            <input type="checkbox" checked={carAtivo} onChange={(e) => setCarAtivo(e.target.checked)} />
            CAR ativo e com trilha de conformidade (confirme conforme SICAR/órgão estadual)
          </label>

          <label className="block font-semibold mb-1">
            VSA — Cobertura vegetal nativa: {cobertura}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={cobertura}
            onChange={(e) => setCobertura(Number(e.target.value))}
            className="w-full mb-3"
          />

          <label className="block font-semibold mb-1">VSA — Cenário de sequestro ({bioma.nome})</label>
          <div className="flex gap-1 mb-1">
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
          <p className="text-xs text-gray-500">
            {cenario.valor_tco2_ha_ano} tCO₂/ha/ano de referência para compor o VSA.
          </p>
        </div>

        <div>
          <p className="font-semibold mb-2">RSG — dimensões (0 a 10, ajuste conforme dado real disponível)</p>
          {ijsaConfig.dimensoes_rsg.map((d) => (
            <div key={d.id} className="mb-2">
              <div className="flex justify-between text-sm">
                <span title={d.descricao}>{d.label}</span>
                <span className="font-mono">{dimensoes[d.id]}</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={dimensoes[d.id]}
                onChange={(e) => setDimensao(d.id, Number(e.target.value))}
                className="w-full"
              />
            </div>
          ))}
          <p className="text-xs text-gray-500 mt-1">
            <StatusDado status="pendente de fonte oficial" /> Valores de simulação — pendentes de
            dado primário (contratos de PSA, pesquisa de renda/segurança alimentar, CAR validado).
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600">VSA (índice)</p>
          <p className="text-2xl font-bold text-blue-700">{vsaIndex.toFixed(1)}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600">RSG (índice)</p>
          <p className="text-2xl font-bold text-green-700">{rsgIndex.toFixed(1)}</p>
        </div>
        <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600">IJSA = RSG / VSA</p>
          <p className="text-2xl font-bold text-gray-800">{ijsa !== null ? ijsa.toFixed(3) : "—"}</p>
        </div>
      </div>

      <div className="mb-6">
        <p className="font-semibold mb-2">Fila de prioridade</p>
        <div className="grid sm:grid-cols-4 gap-2">
          {ijsaConfig.filas_prioridade.map((f) => (
            <div
              key={f.id}
              className="rounded-lg p-3 text-white text-sm"
              style={{
                backgroundColor: f.cor,
                opacity: fila && fila.id === f.id ? 1 : 0.35,
                outline: fila && fila.id === f.id ? "3px solid #333" : "none",
              }}
            >
              <p className="font-bold">
                Fila {f.id} — {f.nome}
              </p>
              <p className="text-xs">
                {f.faixa_min.toFixed(2)}–{f.faixa_max.toFixed(2)}
              </p>
              <p className="text-xs mt-1">{f.acao}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`rounded-lg p-4 border text-sm ${
          elegivel ? "bg-green-50 border-green-300 text-green-900" : "bg-gray-50 border-gray-300 text-gray-700"
        }`}
      >
        <p className="font-semibold">
          {elegivel ? "Elegibilidade inicial atendida (simulação)" : "Elegibilidade inicial não atendida"}
        </p>
        {!elegivel && (
          <ul className="list-disc list-inside text-xs mt-1">
            {motivosInelegibilidade.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}
        <p className="text-xs mt-2 text-gray-500">
          Critérios do protocolo: cobertura vegetal nativa &gt; {ijsaConfig.elegibilidade.cobertura_vegetal_nativa_minima_pct}%,
          CAR ativo, IJSA &lt; {ijsaConfig.elegibilidade.ijsa_maximo}. Fonte: {ijsaConfig.fonte}
        </p>
      </div>
    </div>
  );
}
