import { createClient } from '@supabase/supabase-js@2'

const supabaseUrl = 'https://zeoayqxyytbzwoldgnjp.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inplb2F5cXh5eXRiendvbGRnbmpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDgwODQwNzMsImV4cCI6MjAyMzY2MDA3M30.5YeyPEzuohyM9TNKHDO5A1br2_L0w2nRWJMq-tgdR0Q'
const supabase = createClient(supabaseUrl, supabaseKey)

const { data, error } = await supabase.auth.signUp({
  email: 'example@email.com',
  password: 'example-password',
})

async function signUpNewUser() {
  const { data, error } = await supabase.auth.signUp({
    email: 'example@email.com',
    password: 'example-password',
    options: {
      emailRedirectTo: 'https://example.com/welcome',
    },
  })
}