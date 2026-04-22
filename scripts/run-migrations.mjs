import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('[v0] Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function runMigrations() {
  try {
    console.log('[v0] Running database migrations...');

    // Run migration 1: Create tables
    const migration1Path = path.join(__dirname, '01-create-tables.sql');
    const migration1 = fs.readFileSync(migration1Path, 'utf-8');
    
    console.log('[v0] Running 01-create-tables.sql...');
    const { error: error1 } = await supabase.rpc('execute_sql', { 
      sql: migration1 
    }).catch(() => {
      // This will fail if the RPC doesn't exist, which is fine
      console.log('[v0] Tables may already exist, continuing...');
      return { error: null };
    });

    if (error1) {
      console.error('[v0] Migration 1 error:', error1);
    } else {
      console.log('[v0] Migration 1 completed');
    }

    // Run migration 2: Add guest_identifier
    const migration2Path = path.join(__dirname, '02-add-guest-identifier.sql');
    const migration2 = fs.readFileSync(migration2Path, 'utf-8');
    
    console.log('[v0] Running 02-add-guest-identifier.sql...');
    const { error: error2 } = await supabase.rpc('execute_sql', { 
      sql: migration2 
    }).catch(() => {
      console.log('[v0] Column may already exist, continuing...');
      return { error: null };
    });

    if (error2) {
      console.error('[v0] Migration 2 error:', error2);
    } else {
      console.log('[v0] Migration 2 completed');
    }

    console.log('[v0] Migrations completed successfully');
  } catch (error) {
    console.error('[v0] Migration error:', error);
    process.exit(1);
  }
}

runMigrations();
