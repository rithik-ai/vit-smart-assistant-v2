-- ==========================================================
-- Run this in your Supabase SQL Editor to fix database errors
-- ==========================================================

-- Disable Row Level Security (RLS) on all tables so anonymous 
-- reads and writes from your local Next.js client succeed.

ALTER TABLE chats DISABLE ROW LEVEL SECURITY;
ALTER TABLE messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE faculty_info DISABLE ROW LEVEL SECURITY;
ALTER TABLE fee_structure DISABLE ROW LEVEL SECURITY;
ALTER TABLE academic_calendar DISABLE ROW LEVEL SECURITY;
ALTER TABLE hostel_details DISABLE ROW LEVEL SECURITY;
ALTER TABLE campus_locations DISABLE ROW LEVEL SECURITY;
ALTER TABLE document_chunks DISABLE ROW LEVEL SECURITY;
