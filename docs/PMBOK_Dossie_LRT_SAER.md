# Documento-base de iniciação — Dossiê Territorial Digital + Livro-Razão Territorial (rumo ao Manual SAER)

Organizado no mesmo padrão do Programa Territorial de Biogás (termo de abertura, EAP, cronograma,
riscos, qualidade, RACI), aplicado a este incremento do produto USECO₂. O biogás/SC sai de escopo
deste ciclo, por decisão do patrocinador.

## 1. Termo de abertura

| Elemento | Definição |
|---|---|
| Nome | Dossiê Territorial Digital + Livro-Razão Territorial (LRT) — módulos de evidência e registro do SAER USECO₂ |
| Patrocinador | Projeto USECO₂ / Mesa de Acordos |
| Gerente do incremento | Sessão de desenvolvimento atual (Claude Code) |
| Justificativa | O SAER USECO₂ depende de uma camada de evidência territorial padronizada (dossiê) e de um registro contábil-territorial (LRT) para alimentar seus índices e painéis. Hoje ambos existem apenas como manual e modelos estáticos (um dossiê de exemplo em PDF, uma planilha de plano de contas), sem ferramenta reutilizável. |
| Objetivo geral | Digitalizar o Dossiê Territorial (checklist documental por área-piloto) e o Livro-Razão Territorial (lançamentos por plano de contas), como módulos do app USECO₂, prontos para alimentar o Motor SAER. |
| Prazo de referência | Ciclo único desta sessão de desenvolvimento (sem cronograma de meses — entrega incremental de software). |
| Critério de sucesso | Os dois módulos funcionam no app, com dados de exemplo (Fazenda Urtiga/Santa Terezinha-PB), sem erros de console, e com a relação de cada um com a arquitetura do SAER explicitada na tela. |

## 2. Escopo

### 2.1 Entregas incluídas

| Pacote | Conteúdo |
|---|---|
| E1 — Dossiê Territorial digital | Tela de acompanhamento de status documental por área-piloto/imóvel, com itens padrão (matrícula, CAR/ADA, contrato PSA, laudo MRV, licença ambiental, histórico fundiário) e progresso de completude. |
| E2 — Livro-Razão Territorial digital | Tela de lançamentos por plano de contas (ativos fundiários, ativos ambientais/PSA, passivos de regularização, receitas PSA), com balancete por conta e trilha de validação (gestor fundiário, auditor ambiental, financeiro). |
| E3 — Integração com o SAER | Texto/diagrama na interface explicando como E1 e E2 alimentam o fluxo Dados públicos → Padronização → Georreferenciamento → Motor SAER → Indicadores → Painéis → Decisão. |

### 2.2 Fora do escopo deste ciclo

Programa Territorial de Biogás/SC (PMBOK próprio, pausado a pedido do patrocinador); persistência em
banco de dados/backend real (os módulos rodam com estado local do navegador); emissão de
certificação, inventário oficial ou crédito de carbono (mantém-se o protocolo "prova antes do
crédito" já adotado nos módulos anteriores).

## 3. EAP (Estrutura Analítica do Projeto)

| Código | Pacote | Descrição |
|---|---|---|
| 1.0 | Dados-base | Extrair e estruturar plano de contas (LRT) e itens padrão de dossiê a partir dos manuais e modelos enviados. |
| 2.0 | Dossiê Territorial digital | Componente de tela, estado, cálculo de completude. |
| 3.0 | Livro-Razão Territorial digital | Componente de tela, lançamentos, balancete, trilha de validação. |
| 4.0 | Integração visual com SAER | Texto/diagrama de arquitetura na interface. |
| 5.0 | Verificação | Build, teste em navegador headless, captura de tela, checagem de console. |
| 6.0 | Entrega | Commit, push, atualização do README. |

## 4. Plano de gerenciamento de riscos (resumido)

| Risco | Resposta |
|---|---|
| Dados de exemplo lidos como se fossem reais/oficiais | Rótulos de status por dado (confirmado/estimado/pendente) e avisos de natureza preliminar em ambas as telas, como já padronizado nos módulos anteriores. |
| Confusão entre LRT (registro interno) e contabilidade oficial/cartorial | Aviso explícito de que o LRT não substitui escrituração contábil formal nem registro em cartório. |
| Perda de dados por não haver backend | Persistência em `localStorage` do navegador, com aviso de que não há sincronização entre dispositivos. |

## 5. Critérios de aceitação

- Dossiê: item de documento pode ter status alterado; completude recalculada automaticamente; possível adicionar/remover território.
- LRT: lançamento pode ser adicionado com conta do plano de contas, tipo (débito/crédito), valor e responsável validador; balancete por conta atualiza automaticamente.
- Ambos: sem erros de console no build de verificação; textos em português consistentes com os manuais de origem.

## 6. RACI simplificado

| Entrega | Patrocinador (USECO₂) | Desenvolvimento (sessão atual) |
|---|---|---|
| Definição de escopo | A | C |
| Implementação E1/E2/E3 | C | R |
| Verificação (build/browser) | C | R |
| Aceite final | A | C |

Legenda: R = responsável pela execução; A = autoridade/aprovador; C = consultado.

## 7. Relação com o Manual SAER

```
Dados públicos (SICAR, IBAMA, ICMBio, INCRA, Cartórios...)
        │
        ▼
Padronização  ───────────────►  E1 Dossiê Territorial digital
        │                          (status por documento/território)
        ▼
Georreferenciamento
        │
        ▼
Motor SAER  ◄──────────────────  E2 Livro-Razão Territorial digital
        │                          (ativos, passivos, receitas por território)
        ▼
Indicadores (Ativo Ambiental, REURB Verde, Potencial PSA...)
        │
        ▼
Painéis
        │
        ▼
Decisão
```

E1 é a camada de evidência que precede a padronização de dados; E2 é o registro territorial que
consolida os indicadores gerados pelo Motor SAER. Nenhum dos dois substitui o Motor SAER em si —
este documento apenas prepara o terreno de dados para uma futura implementação do motor completo.
