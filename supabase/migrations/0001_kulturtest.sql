-- Kultur-Selbsttest: Anfragen mit Antworten, Code-Bestätigung und Resultat.
-- Zugriff nur über die Edge Function «kulturtest» mit dem Service-Schlüssel.
-- RLS ist eingeschaltet und hat keine Regeln: Mit dem öffentlichen Schlüssel ist nichts lesbar.

create table if not exists public.kulturtest_anfragen (
  id uuid primary key default gen_random_uuid(),
  erstellt_am timestamptz not null default now(),
  email text,
  einwilligung boolean not null default false,
  code_hash text,
  code_laeuft_ab timestamptz,
  versuche integer not null default 0,
  bestaetigt_am timestamptz,
  antworten jsonb not null,
  werte jsonb not null
);

alter table public.kulturtest_anfragen enable row level security;

create index if not exists kulturtest_anfragen_email_idx on public.kulturtest_anfragen (email, erstellt_am desc);
create index if not exists kulturtest_anfragen_erstellt_idx on public.kulturtest_anfragen (erstellt_am desc);

comment on table public.kulturtest_anfragen is 'Selbsttests von tricomm.ch. email ist leer, wenn der Test ohne E-Mail-Schritt ausgewertet wurde. Unbestätigte Zeilen mit E-Mail werden nach 24 Stunden gelöscht.';
