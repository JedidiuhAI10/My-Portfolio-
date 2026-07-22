import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://gvruvablasbqakipzjau.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd2cnV2YWJsYXNicWFraXB6amF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ2OTQ4MDEsImV4cCI6MjEwMDI3MDgwMX0.O-jPNO82_JldLIvikm-RM42tcSddSHYvnNffpPAtiJA"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
