-- Tabel hasil lomba untuk layar admin (tonton.html).
-- Cara pakai: buka dasbor Supabase > SQL Editor > New query, tempel semua isi file ini, lalu tekan Run.
-- Layar admin hanya boleh MENAMBAH baris. Membaca dan menghapus hasil dilakukan panitia lewat dasbor (Table Editor).

create table if not exists public.lomba_hasil (
  id bigint generated always as identity primary key,
  dibuat timestamptz not null default now(),
  ruang text not null,
  babak int not null,
  peringkat int not null,
  nama text not null,
  karakter text,
  skor int not null,
  stage int,
  ditandai boolean not null default false
);

alter table public.lomba_hasil enable row level security;

drop policy if exists "layar lomba boleh menambah hasil" on public.lomba_hasil;
create policy "layar lomba boleh menambah hasil"
  on public.lomba_hasil for insert
  to anon
  with check (char_length(nama) <= 16 and char_length(ruang) <= 6 and skor >= 0);
