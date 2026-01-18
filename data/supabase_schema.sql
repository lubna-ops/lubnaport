-- Run this in your Supabase SQL Editor

-- 1. PROFILE TABLE
CREATE TABLE profile (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  title TEXT,
  profile_picture TEXT,
  bio TEXT,
  resume_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. SKILLS TABLE
CREATE TABLE skills (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  display_order INT DEFAULT 0
);

-- 3. EXPERIENCE TABLE
CREATE TABLE experience (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  company TEXT NOT NULL,
  role TEXT NOT NULL,
  start_date TEXT,
  end_date TEXT,
  description TEXT,
  display_order INT DEFAULT 0
);

-- 4. PROJECTS TABLE
CREATE TABLE projects (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  description TEXT,
  lod TEXT,
  role TEXT,
  project_code TEXT,
  image_url TEXT,
  image_name TEXT DEFAULT 'Primary_Capture.jpg',
  gallery JSONB DEFAULT '[]',
  documents JSONB DEFAULT '[]',
  display_order INT DEFAULT 0
);

-- 5. EDUCATION TABLE
CREATE TABLE education (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  year TEXT,
  display_order INT DEFAULT 0
);

-- 6. CONTACT TABLE
CREATE TABLE contact (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  email TEXT,
  phone TEXT,
  location TEXT,
  linkedin TEXT
);

-- INSERT INITIAL DATA (MATCHING portfolio.json)
-- You can manually insert your current data or I can provide a script later.

-- ENABLE RLS (Row Level Security)
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact ENABLE ROW LEVEL SECURITY;

-- CREATE POLICIES
-- Public can read everything
CREATE POLICY "Public Read" ON profile FOR SELECT USING (true);
CREATE POLICY "Public Read" ON skills FOR SELECT USING (true);
CREATE POLICY "Public Read" ON experience FOR SELECT USING (true);
CREATE POLICY "Public Read" ON projects FOR SELECT USING (true);
CREATE POLICY "Public Read" ON education FOR SELECT USING (true);
CREATE POLICY "Public Read" ON contact FOR SELECT USING (true);

-- Authenticated (Admin) can do everything
CREATE POLICY "Admin All" ON profile FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All" ON skills FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All" ON experience FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All" ON projects FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All" ON education FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin All" ON contact FOR ALL TO authenticated USING (true);

-- 7. STORAGE BUCKET CONFIGURATION
-- Run this if you haven't created the bucket yet
INSERT INTO storage.buckets (id, name, public) 
VALUES ('portfolio', 'portfolio', true)
ON CONFLICT (id) DO NOTHING;

-- STORAGE POLICIES
-- Allow public access to read files
CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING (bucket_id = 'portfolio');

-- Allow authenticated users (Admin) to upload files
CREATE POLICY "Admin Upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'portfolio');

-- Allow authenticated users (Admin) to update/delete files
CREATE POLICY "Admin Update Delete" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'portfolio');
CREATE POLICY "Admin Delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'portfolio');
