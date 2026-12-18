// Pengaturan lomba online (mode penonton). Isi dari Supabase: Project Settings > API.
//   url : Project URL, misalnya https://abcdefgh.supabase.co
//   key : Publishable key atau anon public key. JANGAN pakai service_role / secret key.
// Hasil tiap babak disimpan ke tabel "lomba_hasil": buat sekali dengan tools/supabase-lomba.sql di SQL Editor Supabase.
// Biarkan kosong untuk mode uji: pemain dan layar admin hanya tersambung antar-tab di browser yang sama.
window.LOMBA_CONFIG = {
  url: 'https://oeefmkrxjoeqcvysuojk.supabase.co',
  key: 'sb_publishable_nTpfCeY7cO5m1ZssdDsf8A_VU4Jn2Fv'
};
