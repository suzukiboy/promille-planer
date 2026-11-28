-- Promille-Planer: Tabelle für die anonyme Statistik.
-- In Supabase: SQL Editor > New query > alles einfügen > Run.
create table if not exists public.events (
  id bigint generated always as identity primary key,
  typ text not null check (typ in ('abend','drink')),
  sprache text check (sprache in ('de','en')),
  geschlecht text check (geschlecht in ('m','f')),
  altersgruppe text check (altersgruppe in ('18-24','25-34','35-44','45-54','55+')),
  essen text check (essen in ('none','snack','meal')),
  modus text check (modus in ('safe','avg')),
  getraenk text check (getraenk in ('krug','seidl','wein','spritzer','sekt','aperol','long','cocktail','shot')),
  nr smallint check (nr between 1 and 100),
  stunde smallint check (stunde between 0 and 23),
  schlaf_stunde smallint check (schlaf_stunde between 0 and 23),
  wochentag smallint check (wochentag between 0 and 6),
  kw text check (kw ~ '^[0-9]{4}-[0-9]{2}$'),
  ueber_budget boolean
);

-- Die App darf nur neue Zeilen anlegen, aber nichts lesen, ändern oder löschen.
alter table public.events enable row level security;
grant insert on public.events to anon;
drop policy if exists "App darf anonym eintragen" on public.events;
create policy "App darf anonym eintragen" on public.events for insert to anon with check (true);

-- Auswertungen (im SQL Editor ausführen):
-- Abende pro Woche:            select kw, count(*) from events where typ='abend' group by kw order by kw;
-- Beliebteste Getränke:        select getraenk, count(*) from events where typ='drink' group by getraenk order by 2 desc;
-- Abende mit mindestens n Drinks: select nr, count(*) from events where typ='drink' group by nr order by nr;
-- Anteil über dem Limit:       select round(100.0*avg(case when ueber_budget then 1 else 0 end),1) as prozent from events where typ='drink';
-- Nach Altersgruppe:           select altersgruppe, geschlecht, count(*) from events where typ='abend' group by 1,2 order by 1,2;
