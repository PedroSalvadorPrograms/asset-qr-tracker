# Inventario de Equipamentos com QR

Rastreamento simples de ativos com etiqueta QR, localizacao, proxima manutencao e status operacional.

## Stack

- Next.js
- TypeScript
- Supabase
- CSS
- qrcode
- GitHub Actions

## Entregas do MVP

- Lista de ativos com filtro visual por status
- Geracao de QR code para etiqueta tecnica
- Mapa simples de manutencao preventiva
- Integracao opcional com Supabase

## Rodar localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Se voce nao preencher as chaves do Supabase, o app sobe com dados de demonstracao.

## Variaveis de ambiente

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Schema base

```sql
create table if not exists assets (
  id text primary key,
  asset_tag text not null,
  model text not null,
  serial_number text not null,
  site_name text not null,
  status text not null check (status in ('online', 'maintenance', 'offline')),
  next_maintenance_at date not null,
  owner text not null,
  created_at timestamptz not null default now()
);
```

