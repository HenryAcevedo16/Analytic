import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://fqrgdnorxggjyswmtxww.supabase.co',
  'sb_publishable_hS4W-db4HfwEL45wMKcS5Q_z5IStlwN'
);

const { data, error } = await supabase
  .from('ai_analysis')
  .select('*')
  .limit(2);

if (error) {
  console.error('Error:', error);
} else if (!data || data.length === 0) {
  console.log('No hay datos en ai_analysis');
} else {
  console.log('Columns:', Object.keys(data[0]));
  console.log('\n--- Analysis text (first 2000 chars) ---');
  console.log(data[0].analysis?.substring(0, 2000) || 'NULL');
  console.log('\n--- Full data ---');
  console.log(JSON.stringify(data[0], null, 2));
}
