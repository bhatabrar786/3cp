-- =====================================================================
-- DEMO SEED — FICTIONAL DATA FOR TESTING ONLY.
-- Never run this in a production/official database, and never present
-- anything seeded here as IUST statistics. All rows are flagged
-- is_demo = true so they can be removed with:
--   delete from public.placement_records where is_demo;
--   delete from public.jobs where is_demo;
--   delete from public.companies where is_demo;
-- The frontend demo mode (src/data/demo.ts) does not require this file.
-- =====================================================================
insert into public.companies (name, description, is_demo)
values ('DemoTech Labs (Demo)', 'Fictional company for testing only.', true),
       ('SampleSoft (Demo)', 'Fictional company for testing only.', true)
on conflict (name) do nothing;
