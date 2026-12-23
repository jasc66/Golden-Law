-- Consultas recibidas por el sitio. Se borran solas al vencer borrar_despues (ver /api/cron/purge).
create table if not exists consultas (
  id              bigint generated always as identity primary key,
  creada          timestamptz not null default now(),
  tipo            text not null check (tipo in ('simple', 'pasos')),
  area            text not null,
  urgencia        text,
  respuestas      jsonb not null default '[]',
  nombre          text not null,
  contacto        text not null,
  canal           text,
  mensaje         text not null,
  estado          text not null default 'nueva' check (estado in ('nueva', 'atendida', 'cerrada')),
  borrar_despues  timestamptz not null
);
create index if not exists consultas_creada_idx on consultas (creada desc);
create index if not exists consultas_borrar_idx on consultas (borrar_despues);

-- Límite de envíos por visitante. La clave es un hash con sal: nunca se guarda la IP.
create table if not exists rate_limits (
  key           text not null,
  window_start  timestamptz not null,
  count         integer not null default 1,
  primary key (key, window_start)
);
