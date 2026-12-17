-- Вставить в Supabase → SQL Editor → Run
create table state (id int primary key, data jsonb not null default '{}', ver int not null default 0);
insert into state (id) values (1);
alter table state enable row level security;
create policy "team" on state for all to authenticated using (true) with check (true);
alter publication supabase_realtime add table state;
