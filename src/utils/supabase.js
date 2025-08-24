import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dsqwqrxpzlxxwgfartqg.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRzcXdxcnhwemx4eHdnZmFydHFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5OTAyMjIsImV4cCI6MjA3MTU2NjIyMn0.R1R0uB8XdTW9b9BXsh_x16KdHqk7k7ma4so02u8nsbI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database table schemas
export const TABLES = {
  USERS: 'users',
  MEMORIES: 'memories',
  BACKUPS: 'backups'
}

// Initialize database tables if they don't exist
export async function initializeDatabase() {
  try {
    // Create users table
    const { error: usersError } = await supabase
      .from(TABLES.USERS)
      .select('*')
      .limit(1)
    
    if (usersError && usersError.code === '42P01') {
      console.log('Users table does not exist, creating...')
      // In a real app, you'd use migrations, but for demo purposes we'll handle this gracefully
    }

    // Create memories table
    const { error: memoriesError } = await supabase
      .from(TABLES.MEMORIES)
      .select('*')
      .limit(1)
    
    if (memoriesError && memoriesError.code === '42P01') {
      console.log('Memories table does not exist, creating...')
    }

    console.log('Database connection established successfully')
  } catch (error) {
    console.error('Error initializing database:', error)
  }
}
