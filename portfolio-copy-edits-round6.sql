-- 14/11/2026: Flock leads with church count; usage counts removed (Yemi's call).
begin;
update bigyems_portfolio.projects
set body = replace(body,
      'Real usage as it stands: more than 800 members, over 4,000 messages, more than 2,200 attendance records and over 1,000 emails sent.',
      'Flock is now used by more than twenty churches across West Africa.'),
    summary = 'Church management SaaS used by 20+ churches across West Africa: eighteen admin modules, twenty member surfaces and a platform console, designed and built end to end.',
    metrics = '{"churches": "20+", "modules": "18"}'::jsonb
where slug = 'flock';
commit;
