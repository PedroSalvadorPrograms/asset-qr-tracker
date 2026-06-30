<p align="center">
  <img src="./docs/thumbnail.svg" alt="Thumbnail do Asset QR Tracker" width="100%" />
</p>

<h1 align="center">Asset QR Tracker</h1>

<p align="center">
  Inventario tecnico para rastrear equipamentos, gerar etiquetas QR e acompanhar manutencao preventiva.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-111827?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-1d4ed8?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Backend-0f766e?style=for-the-badge&logo=supabase&logoColor=white" />
  <img alt="QR Code" src="https://img.shields.io/badge/QR%20Code-Included-0369a1?style=for-the-badge" />
</p>

## Problema que resolve

Controle de ativos tecnicos normalmente vira uma mistura de planilhas, etiquetas inconsistentes e manutencao sem prioridade clara. Este projeto centraliza o inventario e gera identificacao pronta para uso.

## O que o app entrega

- lista de ativos com status operacional
- geracao de QR code por equipamento
- localizacao, serial, responsavel e proxima manutencao
- leitura opcional do Supabase com fallback para dados de exemplo

## Stack

- Next.js 15
- TypeScript
- Supabase
- `qrcode`
- CSS global customizado
- GitHub Actions

## Como rodar

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sem variaveis do Supabase, o app funciona em modo demonstracao.

## Arquivos importantes

- `app/page.tsx`: inventario e cards de ativos
- `lib/demo-data.ts`: massa inicial de equipamentos
- `supabase/schema.sql`: schema de ativos
- `package.json`: dependencia do gerador de QR code

## O que este projeto demonstra

- proximidade com problemas de hardware e infraestrutura
- organizacao de ativos e rastreabilidade
- geracao dinamica de QR code no frontend
- portfolio com cara de uso real em operacao tecnica
