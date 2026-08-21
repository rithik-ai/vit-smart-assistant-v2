-- ==========================================
-- VIT Smart Assistant - Database Schema
-- Run this in your Supabase SQL Editor
-- ==========================================

-- 1. Faculty Information Table
CREATE TABLE IF NOT EXISTS faculty_info (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    designation VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    cabin_number VARCHAR(100),
    research_interests TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Fee Structure Table
CREATE TABLE IF NOT EXISTS fee_structure (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    program_name VARCHAR(255) NOT NULL,
    admission_fee NUMERIC(10, 2) DEFAULT 0,
    tuition_fee_category_1 NUMERIC(10, 2) DEFAULT 0,
    tuition_fee_category_2 NUMERIC(10, 2) DEFAULT 0,
    tuition_fee_category_3 NUMERIC(10, 2) DEFAULT 0,
    tuition_fee_category_4 NUMERIC(10, 2) DEFAULT 0,
    tuition_fee_category_5 NUMERIC(10, 2) DEFAULT 0,
    caution_deposit NUMERIC(10, 2) DEFAULT 0,
    academic_year VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Academic Calendar Table
CREATE TABLE IF NOT EXISTS academic_calendar (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    event_name VARCHAR(255) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    event_type VARCHAR(100) CHECK (event_type IN ('Holiday', 'Exam', 'Instructional', 'Event')),
    description TEXT,
    semester VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Hostel Details Table
CREATE TABLE IF NOT EXISTS hostel_details (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    block_name VARCHAR(255) NOT NULL,
    gender VARCHAR(50) CHECK (gender IN ('Mens', 'Womens')),
    room_types TEXT, -- e.g., '1 Bed, 2 Bed, 3 Bed, 4 Bed, 6 Bed'
    ac_available BOOLEAN DEFAULT TRUE,
    annual_fee_ac NUMERIC(10, 2),
    annual_fee_non_ac NUMERIC(10, 2),
    mess_fee_special NUMERIC(10, 2),
    mess_fee_veg NUMERIC(10, 2),
    mess_fee_non_veg NUMERIC(10, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Hostel Contact Info Table
CREATE TABLE IF NOT EXISTS hostel_contact_info (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    block_code VARCHAR(50) NOT NULL,
    block_name VARCHAR(255) NOT NULL,
    gender VARCHAR(50) CHECK (gender IN ('Mens', 'Womens')),
    landline_number VARCHAR(100),
    email VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Hostel Administration Contacts Table
CREATE TABLE IF NOT EXISTS hostel_admin_contacts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    hostel_type VARCHAR(50) CHECK (hostel_type IN ('Mens', 'Womens')),
    role_name VARCHAR(255) NOT NULL,
    officer_name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone_number VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Campus Locations Table
CREATE TABLE IF NOT EXISTS campus_locations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    location_name VARCHAR(255) NOT NULL,
    category VARCHAR(100) CHECK (category IN ('Academic', 'Administrative', 'Facility', 'Food', 'Other')),
    description TEXT,
    landmark TEXT,
    operating_hours VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Campus Outlets Table (Food, Shops, Tuck Shops, Supermarkets)
CREATE TABLE IF NOT EXISTS campus_outlets (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    outlet_name VARCHAR(255) NOT NULL,
    category VARCHAR(100) CHECK (category IN ('Food Court', 'Cafe', 'Supermarket', 'Hostel Shop', 'Quick Bites')),
    location VARCHAR(255) NOT NULL,
    operating_hours VARCHAR(255),
    specialties TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Chat History Tables (For the AI Assistant UI)
CREATE TABLE IF NOT EXISTS chats (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    chat_id UUID REFERENCES chats(id) ON DELETE CASCADE,
    role VARCHAR(50) CHECK (role IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


-- ==========================================
-- PLACEHOLDER DATA INSERTIONS
-- ==========================================

-- Insert Faculty Info
INSERT INTO faculty_info (name, department, designation, email, cabin_number, research_interests) VALUES
('Dr. Ramesh Kumar', 'SCOPE', 'Professor', 'ramesh.k@vit.ac.in', 'SJT 301', 'Artificial Intelligence, Machine Learning'),
('Dr. Priya Sharma', 'SCOPE', 'Associate Professor', 'priya.s@vit.ac.in', 'SJT 305', 'Data Science, Cloud Computing'),
('Dr. Anil Desai', 'SELECT', 'Dean', 'dean.select@vit.ac.in', 'TT 201', 'Power Systems, Renewable Energy');

-- Insert Fee Structure (B.Tech Computer Science)
INSERT INTO fee_structure (program_name, admission_fee, tuition_fee_category_1, tuition_fee_category_2, caution_deposit, academic_year) VALUES
('B.Tech Computer Science and Engineering', 3000, 198000, 307000, 3000, '2023-2024'),
('B.Tech Electronics and Communication', 3000, 195000, 295000, 3000, '2023-2024');

-- Insert Academic Calendar
INSERT INTO academic_calendar (event_name, start_date, end_date, event_type, semester, description) VALUES
('Fall Semester Commencement', '2023-08-01', '2023-08-01', 'Instructional', 'Fall 2023', 'Classes begin for all senior students.'),
('CAT 1 Examinations', '2023-09-15', '2023-09-22', 'Exam', 'Fall 2023', 'Continuous Assessment Test 1'),
('Diwali Holidays', '2023-11-10', '2023-11-14', 'Holiday', 'Fall 2023', 'Festival holidays for students and staff.');

-- Insert Hostel Details
INSERT INTO hostel_details (block_name, gender, room_types, ac_available, annual_fee_ac, annual_fee_non_ac, mess_fee_special) VALUES
('Q Block', 'Mens', '1 Bed, 2 Bed, 3 Bed, 4 Bed', TRUE, 115000, 85000, 65000),
('L Block', 'Mens', '2 Bed, 3 Bed, 4 Bed', FALSE, NULL, 75000, 65000),
('E Block', 'Womens', '2 Bed, 3 Bed, 4 Bed, 6 Bed', TRUE, 110000, 80000, 65000);

-- Insert Campus Locations
INSERT INTO campus_locations (location_name, category, description, landmark, operating_hours) VALUES
('Silver Jubilee Tower (SJT)', 'Academic', 'Main building for Computer Science (SCOPE) classes and labs.', 'Near main gate', '08:00 AM - 08:00 PM'),
('Food Court (FC)', 'Food', 'Multi-cuisine food court serving students and staff.', 'Near Mens Hostel Q Block', '07:30 AM - 11:30 PM'),
('Periyar Central Library', 'Facility', 'Main campus library with extensive academic resources.', 'Center of campus', '08:00 AM - 12:00 AM');
