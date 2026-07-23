import { useEffect, useMemo, useState } from "react";
import lrtConfig from "../../data/lrt_plano_contas.json";
import StatusDado from "./StatusDado";

const STORAGE_KEY_LANCAMENTOS = "useco2_lrt_lancamentos";
const STORAGE_KEY_DOSSIES = "useco2_dossies";

function carregarLancamentos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LANCAMENTOS);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignora e cai no padrão
  }
  return [];
}

function carregarTerritoriosDisponiveis() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DOSSIES);
    if (raw) {
      const dossies = JSON.parse(raw);
      if (dossies.length) return dossies.map((d) => d.territorio);
    }
  } catch {
    // ignora e cai no padrão
  }
  return ["Fazenda Urtiga"];
}

function formatBRL(v) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function LivroRazaoTerritorial() {
  const territoriosDisponiveis = carregarTerritoriosDisponiveis();
  const [lancamentos, setLancamentos] = useState(carregarLancamentos);
  const [form, setForm] = useState({
    data: new Date().toISOString().slice(0, 10),
    territorio: territoriosDisponiveis[0],
    contaCodigo: lrtConfig.contas[0].codigo,
    tipoLancamento: "Débito",
    valor: "",
    descricao: "",
    validadoGestor: false,
    validadoAuditor: false,
    validadoFinanceiro: false,
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LANCAMENTOS, JSON.stringify(lancamentos));
  }, [lancamentos]);

  const balancete = useMemo(() => {
    return lrtConfig.contas.map((conta) => {
      const doConta = lancamentos.filter((l) => l.contaCodigo === conta.codigo);
      const debitos = doConta.filter((l) => l.tipoLancamento === "Débito").reduce((s, l) => s + l.valor, 0);
      const creditos = doConta.filter((l) => l.tipoLancamento === "Crédito").reduce((s, l) => s + l.valor, 0);
      return { ...conta, debitos, creditos, saldo: debitos - creditos };
    });
  }, [lancamentos]);

  const adicionarLancamento = () => {
    const valorNum = Number(form.valor);
    if (!valorNum || valorNum <= 0 || !form.descricao.trim()) return;
    setLancamentos((prev) => [
      ...prev,
      { id: Date.now(), ...form, valor: valorNum },
    ]);
    setForm((f) => ({ ...f, valor: "", descricao: "", validadoGestor: false, validadoAuditor: false, validadoFinanceiro: false }));
  };

  const removerLancamento = (id) => setLancamentos((prev) => prev.filter((l) => l.id !== id));

  return (
    <div className="bg-white shadow-lg p-6 rounded-xl w-full max-w-4xl">
      <h2 className="text-lg font-bold mb-1">Livro-Razão Territorial (LRT)</h2>
      <p className="text-xs text-gray-500 mb-4">
        Registro contábil-territorial dos ativos, passivos e receitas de um território — camada que
        consolida os indicadores do Motor SAER. {lrtConfig.fonte}
      </p>

      <div className="bg-amber-50 border border-amber-300 text-amber-900 text-sm rounded-lg p-3 mb-4">
        <StatusDado status="estimado" /> Ferramenta de controle interno preliminar. Não substitui
        escrituração contábil formal, registro em cartório, nem inventário oficial de créditos de
        carbono ou PSA.
      </div>

      <div className="mb-6">
        <p className="font-semibold text-sm mb-2">Fluxo de implantação (30 dias)</p>
        <div className="grid sm:grid-cols-4 gap-2">
          {lrtConfig.fluxo_implantacao.map((f) => (
            <div key={f.semana} className="bg-blue-50 border border-blue-200 rounded p-2 text-xs">
              <p className="font-bold">Semana {f.semana}</p>
              <p>{f.titulo}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 mb-4 bg-gray-50 border rounded p-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Data</label>
          <input
            type="date"
            value={form.data}
            onChange={(e) => setForm({ ...form, data: e.target.value })}
            className="p-2 border rounded w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Território</label>
          <input
            list="territorios-lrt"
            value={form.territorio}
            onChange={(e) => setForm({ ...form, territorio: e.target.value })}
            className="p-2 border rounded w-full text-sm"
          />
          <datalist id="territorios-lrt">
            {territoriosDisponiveis.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Conta</label>
          <select
            value={form.contaCodigo}
            onChange={(e) => setForm({ ...form, contaCodigo: e.target.value })}
            className="p-2 border rounded w-full text-sm"
          >
            {lrtConfig.contas.map((c) => (
              <option key={c.codigo} value={c.codigo}>
                {c.codigo} — {c.descricao}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Tipo de lançamento</label>
          <select
            value={form.tipoLancamento}
            onChange={(e) => setForm({ ...form, tipoLancamento: e.target.value })}
            className="p-2 border rounded w-full text-sm"
          >
            <option>Débito</option>
            <option>Crédito</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Valor (R$)</label>
          <input
            type="number"
            value={form.valor}
            onChange={(e) => setForm({ ...form, valor: e.target.value })}
            className="p-2 border rounded w-full text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold mb-1">Descrição</label>
          <input
            value={form.descricao}
            onChange={(e) => setForm({ ...form, descricao: e.target.value })}
            className="p-2 border rounded w-full text-sm"
            placeholder="ex.: Pagamento PSA referente a..."
          />
        </div>

        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold mb-1">
            Validação ({lrtConfig.governanca.regra})
          </label>
          <div className="flex gap-4 text-xs">
            {lrtConfig.governanca.validadores_exigidos.map((v, i) => {
              const campo = ["validadoGestor", "validadoAuditor", "validadoFinanceiro"][i];
              return (
                <label key={v} className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={form[campo]}
                    onChange={(e) => setForm({ ...form, [campo]: e.target.checked })}
                  />
                  {v}
                </label>
              );
            })}
          </div>
        </div>

        <div className="sm:col-span-3">
          <button onClick={adicionarLancamento} className="px-4 py-2 rounded bg-green-600 text-white text-sm w-full">
            Adicionar lançamento
          </button>
        </div>
      </div>

      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2 pr-2">Data</th>
            <th className="py-2 pr-2">Território</th>
            <th className="py-2 pr-2">Conta</th>
            <th className="py-2 pr-2">Tipo</th>
            <th className="py-2 pr-2">Valor</th>
            <th className="py-2 pr-2">Validação</th>
            <th className="py-2 pr-2"></th>
          </tr>
        </thead>
        <tbody>
          {lancamentos.length === 0 && (
            <tr>
              <td colSpan={7} className="py-4 text-center text-gray-400 text-xs">
                Nenhum lançamento ainda.
              </td>
            </tr>
          )}
          {lancamentos.map((l) => {
            const validado = l.validadoGestor && l.validadoAuditor && l.validadoFinanceiro;
            return (
              <tr key={l.id} className="border-b">
                <td className="py-2 pr-2 whitespace-nowrap">{l.data}</td>
                <td className="py-2 pr-2 whitespace-nowrap">{l.territorio}</td>
                <td className="py-2 pr-2 whitespace-nowrap">{l.contaCodigo}</td>
                <td className="py-2 pr-2">{l.tipoLancamento}</td>
                <td className="py-2 pr-2 whitespace-nowrap">{formatBRL(l.valor)}</td>
                <td className="py-2 pr-2">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full border ${
                      validado
                        ? "bg-green-100 text-green-800 border-green-300"
                        : "bg-gray-100 text-gray-600 border-gray-300"
                    }`}
                  >
                    {validado ? "Validado" : "Pendente de validação"}
                  </span>
                </td>
                <td className="py-2 pr-2">
                  <button onClick={() => removerLancamento(l.id)} className="text-red-600 text-xs">
                    remover
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h3 className="font-bold mb-2">Balancete territorial</h3>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2 pr-2">Conta</th>
            <th className="py-2 pr-2">Tipo</th>
            <th className="py-2 pr-2">Débitos</th>
            <th className="py-2 pr-2">Créditos</th>
            <th className="py-2 pr-2">Saldo</th>
          </tr>
        </thead>
        <tbody>
          {balancete.map((c) => (
            <tr key={c.codigo} className="border-b">
              <td className="py-2 pr-2">
                {c.codigo} — {c.descricao}
              </td>
              <td className="py-2 pr-2">{c.tipo}</td>
              <td className="py-2 pr-2">{formatBRL(c.debitos)}</td>
              <td className="py-2 pr-2">{formatBRL(c.creditos)}</td>
              <td className={`py-2 pr-2 font-semibold ${c.saldo >= 0 ? "text-green-700" : "text-red-700"}`}>
                {formatBRL(c.saldo)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
