-- Zwei Angaben am Anfang des Selbsttests: Branche und Grösse der Organisation.
alter table public.kulturtest_anfragen add column if not exists branche text;
alter table public.kulturtest_anfragen add column if not exists groesse text;
