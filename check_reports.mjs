import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://fqrgdnorxggjyswmtxww.supabase.co',
  'sb_publishable_hS4W-db4HfwEL45wMKcS5Q_z5IStlwN'
);

async function checkReports() {
  const { data, error } = await supabase
    .from('monthly_reports')
    .select('id, mes, year, created_at')
    .order('year', { ascending: false })
    .order('created_at', { ascending: false });
    
  if (error) console.error(error);
  else console.log(data);
}

checkReports();
