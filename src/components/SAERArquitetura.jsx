const ETAPAS = [
  { titulo: "Dados públicos", detalhe: "INMET, CPTEC, INPE, NASA POWER, ANA, EMBRAPA, IBGE, MapBiomas, ICMBio, IBAMA, INCRA, SICAR, Cartórios, entre outros." },
  { titulo: "Padronização", detalhe: "Dossiê Territorial digital — checklist de evidência por área-piloto/imóvel (aba \"Dossiê Territorial\")." },
  { titulo: "Georreferenciamento", detalhe: "Vinculação dos documentos e lançamentos a um território, imóvel ou município." },
  { titulo: "Motor SAER", detalhe: "Consolidação dos dados padronizados e georreferenciados em indicadores territoriais." },
  { titulo: "Indicadores", detalhe: "Ativo Ambiental, Vulnerabilidade Climática, Risco Econômico, Governança, Potencial PSA, Potencial Energético, REURB Verde — e o Livro-Razão Territorial (aba \"Livro-Razão Territorial\") como registro de ativos, passivos e receitas por território." },
  { titulo: "Painéis", detalhe: "Abas Pegada, Sequestro, Comparador e IJSA deste app." },
  { titulo: "Decisão", detalhe: "Subsídio técnico não vinculante para planejamento, gestão de riscos e financiamento sustentável." },
];

const INDICES = [
  "Índice de Ativo Ambiental",
  "Vulnerabilidade Climática",
  "Risco Econômico",
  "Governança",
  "Potencial PSA",
  "Potencial Energético",
  "REURB Verde",
];

export default function SAERArquitetura() {
  return (
    <div className="bg-white shadow-lg p-6 rounded-xl w-full max-w-4xl">
      <h2 className="text-lg font-bold mb-1">Arquitetura SAER</h2>
      <p className="text-xs text-gray-500 mb-4">
        SAER USECO₂ — Manual Técnico Consolidado: arquitetura de inteligência territorial integrada
        ao GRID USECO₂, a partir de dados públicos oficiais, para diagnósticos ambientais,
        climáticos, fundiários, sociais, econômicos e energéticos. Esta tela situa os módulos deste
        app dentro dessa arquitetura.
      </p>

      <div className="space-y-2 mb-6">
        {ETAPAS.map((e, i) => (
          <div key={e.titulo} className="flex gap-3 items-start">
            <div className="flex flex-col items-center">
              <div className="w-7 h-7 rounded-full bg-green-700 text-white text-xs flex items-center justify-center font-bold">
                {i + 1}
              </div>
              {i < ETAPAS.length - 1 && <div className="w-px flex-1 bg-green-300 my-1" style={{ minHeight: "1.25rem" }} />}
            </div>
            <div className="pb-2">
              <p className="font-semibold text-sm">{e.titulo}</p>
              <p className="text-xs text-gray-600">{e.detalhe}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 border rounded-lg p-4">
        <p className="font-semibold text-sm mb-2">Índices previstos no Manual SAER</p>
        <div className="flex flex-wrap gap-2">
          {INDICES.map((i) => (
            <span key={i} className="text-xs px-2 py-1 rounded-full border bg-white text-gray-700">
              {i}
            </span>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Este app hoje implementa protótipos de painel (pegada, sequestro, comparador, IJSA) e as
          duas camadas de dados-base (Dossiê Territorial e Livro-Razão Territorial). O Motor SAER
          propriamente dito — a consolidação automatizada das fontes públicas em todos os índices
          acima — é trabalho futuro, fora do escopo deste incremento.
        </p>
      </div>
    </div>
  );
}
