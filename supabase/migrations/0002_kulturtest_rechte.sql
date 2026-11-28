-- Die Edge Function «kulturtest» arbeitet mit dem Service-Schlüssel. Ohne diese Rechte
-- antwortete die Datenbank mit 403 und es wurde nichts gespeichert.
-- anon und authenticated erhalten weiterhin nichts, RLS bleibt eingeschaltet.
grant select, insert, update, delete on table public.kulturtest_anfragen to service_role;
revoke all on table public.kulturtest_anfragen from anon, authenticated;
