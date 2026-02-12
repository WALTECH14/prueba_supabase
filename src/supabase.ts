import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ucgbbmcrsqlcpcwutkjo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVjZ2JibWNyc3FsY3Bjd3V0a2pvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwMjQ3NTQsImV4cCI6MjA3OTYwMDc1NH0.JC6820ghq7JST8gmMSFEtX_W7rPVreoRUO9OPbVoOBw'

export const supabase = createClient(supabaseUrl, supabaseKey)
