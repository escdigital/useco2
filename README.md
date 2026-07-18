# 🌱 USECO₂ — Pegada x Sequestro de Carbono

Protótipo do módulo M2 (calculadora/dashboard de GEE) da plataforma **Mesa de Acordos / USECO₂**,
desenvolvido no âmbito da cooperação técnica **USECO₂ Justiça Carbono Zero**.

## O que a ferramenta faz

- **Pegada individual**: estimativa de emissões mensais (energia, transporte) para pessoa física.
- **Sequestro por município**: estimativa de remoção de CO₂ pela vegetação nativa remanescente,
  por bioma predominante (Caatinga, Mata Atlântica), com cenários conservador/médio/otimista.
- **Comparador de municípios**: confronta pegada estimada da população com sequestro estimado da
  vegetação nativa, lado a lado com o PIB per capita, para os municípios-piloto do projeto
  (Mamanguape e Rio Tinto/PB, Abreu e Lima e Paulista/PE, Serra/ES como caso-controle, e
  Patos/PB como caso de referência do bioma Caatinga).

## Natureza do produto

Esta calculadora é **diagnóstica e metodológica**. Segue o protocolo "prova antes do crédito":
nenhum resultado aqui constitui inventário oficial de emissões/remoções, certificação, geração de
crédito de carbono, compensação ou declaração de neutralidade. Todo dado exibido traz um selo de
status — **confirmado** (fonte oficial citada), **estimado** (literatura científica ou aplicação
top-down de médias nacionais) ou **pendente de fonte oficial** — para que nenhuma estimativa seja
apresentada como fato consumado.

Fontes usadas: IBGE (Censo Demográfico 2022, Produto Interno Bruto dos Municípios 2023), SEEG/
Observatório do Clima (Relatório Analítico 2024), Embrapa/rede OndaCBC, Centro Sabiá, CCARBON/USP
e FAPESP. Ver `data/municipios.json` e `data/biomas_sequestro.json` para a atribuição de fonte de
cada valor.

## 🚀 Como rodar localmente
```bash
npm install
npm run dev
```

## 📦 Como gerar build
```bash
npm run build
```

## 🌍 Deploy
- Conecte este repositório ao **Netlify** ou **Vercel**
- Configure:
  - Build command: `npm run build`
  - Publish directory: `dist`
- Aponte o domínio **www.useco2.com.br** no painel UOL Host para os DNS do Netlify/Vercel.

---
Baseado em fatores de emissão da **EPA**, **GHG Protocol Brasil** e dados públicos oficiais (IBGE, SEEG).
