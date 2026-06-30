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
