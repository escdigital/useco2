import { useEffect, useState } from "react";
import dossieConfig from "../../data/dossie_itens_padrao.json";
import StatusDado from "./StatusDado";

const STORAGE_KEY = "useco2_dossies";

function territorioPadrao() {
  const ex = dossieConfig.exemplo;
  return [
    {
      id: "fazenda-urtiga",
      territorio: ex.territorio,
      municipio: ex.municipio,
      uf: ex.uf,
      status: { ...ex.status },
      itensCustom: [],
    },
  ];
}

function carregarTerritorios() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignora e cai no padrão
  }
  return territorioPadrao();
}

const CORES_STATUS = {
  OK: "bg-green-100 text-green-800 border-green-300",
  Pendente: "bg-red-100 text-red-800 border-red-300",
  "Em elaboração": "bg-yellow-100 text-yellow-800 border-yellow-300",
  "Não se aplica": "bg-gray-100 text-gray-500 border-gray-300",
};

export default function DossieTerritorial() {
  const [territorios, setTerritorios] = useState(carregarTerritorios);
  const [territorioId, setTerritorioId] = useState(territorios[0]?.id);
  const [novoNome, setNovoNome] = useState("");
  const [novoMunicipio, setNovoMunicipio] = useState("");
  const [novoUf, setNovoUf] = useState("");
  const [itemCustomNome, setItemCustomNome] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(territorios));
  }, [territorios]);

  const territorio = territorios.find((t) => t.id === territorioId) || territorios[0];

  const itens = [
    ...dossieConfig.itens_padrao,
    ...(territorio?.itensCustom || []).map((nome, i) => ({
      id: `custom-${i}`,
      nome,
      fonte_referencia: "Item adicionado manualmente",
    })),
  ];

  const aplicaveis = itens.filter((it) => territorio?.status[it.id] !== "Não se aplica");
  const completos = aplicaveis.filter((it) => territorio?.status[it.id] === "OK");
  const completude = aplicaveis.length ? Math.round((completos.length / aplicaveis.length) * 100) : 0;

  const atualizarStatus = (itemId, status) => {
    setTerritorios((prev) =>
      prev.map((t) => (t.id === territorioId ? { ...t, status: { ...t.status, [itemId]: status } } : t))
    );
  };

  const adicionarTerritorio = () => {
    if (!novoNome.trim()) return;
    const id = `${novoNome.trim().toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;
    const statusInicial = Object.fromEntries(dossieConfig.itens_padrao.map((it) => [it.id, "Pendente"]));
    const novo = {
      id,
      territorio: novoNome.trim(),
      municipio: novoMunicipio.trim(),
      uf: novoUf.trim().toUpperCase(),
      status: statusInicial,
      itensCustom: [],
    };
    setTerritorios((prev) => [...prev, novo]);
    setTerritorioId(id);
    setNovoNome("");
    setNovoMunicipio("");
    setNovoUf("");
  };

  const removerTerritorio = () => {
    if (territorios.length <= 1) return;
    setTerritorios((prev) => prev.filter((t) => t.id !== territorioId));
    setTerritorioId(territorios.find((t) => t.id !== territorioId)?.id);
  };

  const adicionarItemCustom = () => {
    if (!itemCustomNome.trim()) return;
    setTerritorios((prev) =>
      prev.map((t) =>
        t.id === territorioId
          ? { ...t, itensCustom: [...(t.itensCustom || []), itemCustomNome.trim()] }
          : t
      )
    );
    const novoId = `custom-${(territorio.itensCustom || []).length}`;
    atualizarStatus(novoId, "Pendente");
    setItemCustomNome("");
  };

  if (!territorio) return null;

  return (
    <div className="bg-white shadow-lg p-6 rounded-xl w-full max-w-4xl">
      <h2 className="text-lg font-bold mb-1">Dossiê Territorial digital</h2>
      <p className="text-xs text-gray-500 mb-4">
        Checklist de evidência documental por área-piloto/imóvel — camada de padronização que
        antecede o Motor SAER. Modelo de origem: Dossiê Territorial — Fazenda Urtiga, Santa
        Terezinha/PB.
      </p>

      <div className="bg-amber-50 border border-amber-300 text-amber-900 text-sm rounded-lg p-3 mb-4">
        <StatusDado status="pendente de fonte oficial" /> Os status abaixo são preenchidos
        manualmente nesta tela e ficam salvos apenas neste navegador. Não substituem a checagem
        documental oficial junto ao cartório, SICAR/IBAMA ou órgão competente.
      </div>

      <div className="flex flex-wrap gap-2 items-end mb-4">
        <div>
          <label className="block text-sm font-semibold mb-1">Território / imóvel</label>
          <select
            value={territorioId}
            onChange={(e) => setTerritorioId(e.target.value)}
            className="p-2 border rounded"
          >
            {territorios.map((t) => (
              <option key={t.id} value={t.id}>
                {t.territorio} {t.municipio ? `— ${t.municipio}/${t.uf}` : ""}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={removerTerritorio}
          disabled={territorios.length <= 1}
          className="px-3 py-2 text-sm rounded border border-red-300 text-red-700 disabled:opacity-30"
        >
          Remover este território
        </button>
      </div>

      <div className="flex flex-wrap gap-2 items-end mb-6 bg-gray-50 border rounded p-3">
        <div>
          <label className="block text-xs font-semibold mb-1">Novo território</label>
          <input value={novoNome} onChange={(e) => setNovoNome(e.target.value)} className="p-1.5 border rounded text-sm" placeholder="Nome" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Município</label>
          <input value={novoMunicipio} onChange={(e) => setNovoMunicipio(e.target.value)} className="p-1.5 border rounded text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">UF</label>
          <input value={novoUf} onChange={(e) => setNovoUf(e.target.value)} maxLength={2} className="p-1.5 border rounded text-sm w-14" />
        </div>
        <button onClick={adicionarTerritorio} className="px-3 py-2 text-sm rounded bg-green-600 text-white">
          Adicionar território
        </button>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="font-semibold">Completude do dossiê</span>
          <span>{completude}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div className="bg-green-600 h-3 rounded-full" style={{ width: `${completude}%` }} />
        </div>
      </div>

      <table className="w-full text-sm border-collapse mb-4">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2 pr-2">Documento</th>
            <th className="py-2 pr-2">Fonte de referência</th>
            <th className="py-2 pr-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((it) => (
            <tr key={it.id} className="border-b">
              <td className="py-2 pr-2">{it.nome}</td>
              <td className="py-2 pr-2 text-xs text-gray-500">{it.fonte_referencia}</td>
              <td className="py-2 pr-2">
                <select
                  value={territorio.status[it.id] || "Pendente"}
                  onChange={(e) => atualizarStatus(it.id, e.target.value)}
                  className={`text-xs px-2 py-1 rounded-full border ${CORES_STATUS[territorio.status[it.id]] || ""}`}
                >
                  {dossieConfig.status_possiveis.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <label className="block text-xs font-semibold mb-1">Adicionar documento específico deste território</label>
          <input
            value={itemCustomNome}
            onChange={(e) => setItemCustomNome(e.target.value)}
            className="p-2 border rounded w-full text-sm"
            placeholder="ex.: Autorização de reserva legal"
          />
        </div>
        <button onClick={adicionarItemCustom} className="px-3 py-2 text-sm rounded bg-green-600 text-white">
          Adicionar item
        </button>
      </div>
    </div>
  );
}
