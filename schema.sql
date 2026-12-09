create table if not exists public.birthday_content (
 id integer primary key check (id=1),
 content jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.birthday_content enable row level security;
-- Intentionally no anon/authenticated table policies. Server API uses service role only
-- after checking the visitor passcode and (for writes) the separate admin login.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('birthday-assets','birthday-assets',true,10485760,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
create policy "Admin uploads birthday images" on storage.objects
for insert to authenticated with check (bucket_id='birthday-assets');
create policy "Birthday images can be displayed" on storage.objects
for select to public using (bucket_id='birthday-assets');
