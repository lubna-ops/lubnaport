-- SEED DATA FOR LUBNA HAKEEM PORTFOLIO
-- Run this in your Supabase SQL Editor AFTER running supabase_schema.sql

-- 1. Profile
INSERT INTO profile (id, name, title, profile_picture, bio, resume_url) OVERRIDING SYSTEM VALUE
VALUES (1, 'Lubna Hakeem', 'BIM Engineer', '/profile.jpg', 'Detail oriented BIM Engineer with 2+ years of experience. Proficient in Revit, Navisworks, BIM 360, and AutoCAD. Specialized in structural modeling (LOD 300-400), 3D visualization, and project coordination. Committed to delivering high-quality BIM solutions that streamline construction workflows and enhance project outcomes.', '/Lubna-dxb.pdf')
ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  title = EXCLUDED.title,
  profile_picture = EXCLUDED.profile_picture,
  bio = EXCLUDED.bio,
  resume_url = EXCLUDED.resume_url;

-- 2. Skills
DELETE FROM skills;
INSERT INTO skills (name, display_order) VALUES
('Building Information Modeling (BIM)', 0),
('Autodesk Revit (Architecture & Structure)', 1),
('Navisworks', 2),
('BIM 360', 3),
('AutoCAD 2D & 3D', 4),
('Structural Modeling (LOD 300–400)', 5),
('Bluebeam', 6),
('3D Modeling & Visualization', 7),
('Quantity Take-Offs & Shop Drawings', 8),
('Sustainable Building Design', 9),
('Microsoft Office Suite', 10),
('Communication & Collaboration', 11),
('Project Coordination & Management', 12);

-- 3. Experience
DELETE FROM experience;
INSERT INTO experience (company, role, start_date, end_date, description, display_order) VALUES
('Divine BIM Consultants', 'Structural BIM Engineer', '2024', 'Present', 'Leading structural BIM modeling projects, coordinating with multidisciplinary teams, and ensuring adherence to BIM standards and protocols. Developing detailed structural models (LOD 400) for various construction projects.', 0),
('CADDWAY Institute & Architectural Services', 'BIM Engineer', '2023-04', '2024-08', 'Created detailed BIM models for architectural and structural projects. Performed clash detection using Navisworks, prepared quantity take-offs and shop drawings, and collaborated with project teams to optimize design efficiency.', 1);

-- 4. Projects
DELETE FROM projects;
INSERT INTO projects (name, description, lod, role, display_order) VALUES
('Great Value – Phase V, Noida', 'Comprehensive structural BIM modeling for a large-scale commercial development project in Noida.', 'LOD 400', 'Structural BIM Engineer', 0),
('MAHSR High-Speed Rail', 'Structural modeling and coordination for the Mumbai-Ahmedabad High-Speed Rail corridor project.', 'LOD 400', 'BIM Engineer', 1),
('Reliance BP Mobility Ltd (RBML)', 'BIM modeling and documentation for fuel retail infrastructure projects across India.', 'LOD 350', 'BIM Engineer', 2),
('MRO Hangar – Ahmedabad International Airport', 'Detailed structural BIM modeling for aircraft maintenance, repair, and overhaul hangar facility.', 'LOD 400', 'Structural BIM Engineer', 3),
('UAE Projects', 'Multiple commercial and residential projects in the United Arab Emirates, involving various levels of detail.', 'LOD 250–400', 'BIM Engineer', 4);

-- 5. Education
DELETE FROM education;
INSERT INTO education (degree, institution, year, display_order) VALUES
('M.Tech Structural Engineering', 'RIMT University', '2023', 0),
('B.Tech Civil Engineering', 'Chandigarh Group of Colleges', '2021', 1);

-- 6. Contact
INSERT INTO contact (id, phone, email, location, linkedin) OVERRIDING SYSTEM VALUE
VALUES (1, '+917006064518', 'Lubna.hakim38@gmail.com', 'Chandigarh', 'https://www.linkedin.com/in/lubna-hakeem-447979282/')
ON CONFLICT (id) DO UPDATE SET 
  phone = EXCLUDED.phone,
  email = EXCLUDED.email,
  location = EXCLUDED.location,
  linkedin = EXCLUDED.linkedin;
