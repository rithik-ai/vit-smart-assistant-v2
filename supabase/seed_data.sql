-- ==========================================
-- VIT Smart Assistant - Realistic Seed Data
-- ==========================================

-- 1. Faculty Information
INSERT INTO faculty_info (name, department, designation, email, cabin_number, research_interests) VALUES
('Dr. G. Viswanathan', 'Administration', 'Founder and Chancellor', 'chancellor@vit.ac.in', 'Main Block, 1st Floor', 'Higher Education Administration, Public Policy'),
('Mr. Sankar Viswanathan', 'Administration', 'Vice President', 'vp.sankar@vit.ac.in', 'Main Block', 'Educational Leadership'),
('Dr. V.S. Kanchana Bhaaskaran', 'Administration', 'Vice Chancellor', 'vc@vit.ac.in', 'Main Block', 'Academic Planning and Administration'),
('Dr. Partha Sharathi Mallick', 'Administration', 'Pro-Vice Chancellor', 'provc@vit.ac.in', 'Main Block', 'Engineering Education'),
('Dr. T. Jayabarathi', 'Administration', 'Registrar', 'registrar@vit.ac.in', 'Main Block', 'Academic Affairs'),
('Dr. R. Ganesan', 'SCOPE', 'Dean', 'dean.scope@vit.ac.in', 'SJT 101', 'Data Analytics, Network Security'),
('Dr. John Singh K.', 'SCOPE', 'Professor', 'john.singh@vit.ac.in', 'SJT 305', 'Machine Learning, Bioinformatics'),
('Dr. S. Sivagami', 'SENSE', 'Dean', 'dean.sense@vit.ac.in', 'TT 302', 'VLSI Design, Embedded Systems'),
('Dr. Sudhakar R.', 'SELECT', 'Professor', 'sudhakar.r@vit.ac.in', 'SMV 104', 'Power Electronics, Control Systems'),
('SONAM SHRIVASTAVA', 'SELECT', 'Assistant Professor Sr. Grade 2', 'sonam.shrivastava@vit.ac.in', 'SJT 525', 'Electrical Engineering, Power Systems'),
('JAGADEESAN S', 'SCOPE', 'Assistant Professor Sr. Grade 2', 's.jagadeesan@vit.ac.in', 'PRP BLOCK 217-12', 'Computer Science, Information Systems'),
('MALATHY E', 'SCOPE', 'Assistant Professor Sr. Grade 1', 'e.malathy@vit.ac.in', 'SJT-116-A16', 'Computer Science, Software Engineering'),
('VANISHREE J', 'SELECT', 'Assistant Professor Sr. Grade 2', 'j.vanishree@vit.ac.in', 'TT031', 'Electrical Engineering, Power Electronics'),
('RAJALEKSHMI K', 'SSL', 'Assistant Professor Grade 1', 'rajalekshmi.k@vit.ac.in', 'TT-116', 'Social Sciences, Languages'),
('SRIRAM G', 'SSL', 'Associate Professor Grade 1', 'sriram.g@vit.ac.in', 'SJT - 111 A 25', 'Languages, Social Sciences'),
('CLEMENT J', 'SAS', 'Assistant Professor Sr. Grade 1', 'clement.j@vit.ac.in', 'SJT ANNEX 201-B', 'Advanced Sciences, Mathematics');

-- 2. Fee Structure (B.Tech - Fall 2024 Admissions)
INSERT INTO fee_structure (program_name, admission_fee, tuition_fee_category_1, tuition_fee_category_2, tuition_fee_category_3, caution_deposit, academic_year) VALUES
('B.Tech - Group A (Bioengineering, Biotechnology, Chemical, Civil, EEE)', 3000, 173000, 233000, 343000, 3000, '2024-2025'),
('B.Tech - Group B (CSE, ECE, Mechanical, IT)', 3000, 195000, 307000, 405000, 3000, '2024-2025'),
('B.Tech Computer Science and Engineering (Bioinformatics)', 3000, 195000, 307000, 405000, 3000, '2024-2025'),
('B.Tech Electronics and Communication Engineering', 3000, 195000, 307000, 405000, 3000, '2024-2025');

-- 3. Academic Calendar
INSERT INTO academic_calendar (event_name, start_date, end_date, event_type, semester, description) VALUES
('Commencement of Fall Semester Classes (Senior Students)', '2024-07-22', '2024-07-22', 'Instructional', 'Fall 2024', 'First day of classes for all returning undergraduate and postgraduate students.'),
('Independence Day', '2024-08-15', '2024-08-15', 'Holiday', 'Fall 2024', 'National Holiday'),
('Continuous Assessment Test (CAT) I', '2024-09-02', '2024-09-09', 'Exam', 'Fall 2024', 'First term assessment exams.'),
('GraVITas - Tech Fest', '2024-09-27', '2024-09-29', 'Event', 'Fall 2024', 'Annual international techno-management festival of VIT.'),
('Continuous Assessment Test (CAT) II', '2024-10-21', '2024-10-28', 'Exam', 'Fall 2024', 'Second term assessment exams.'),
('Diwali Holidays', '2024-10-31', '2024-11-03', 'Holiday', 'Fall 2024', 'Festival of Lights holiday break.'),
('Term End Examinations (FAT)', '2024-11-25', '2024-12-14', 'Exam', 'Fall 2024', 'Final assessment tests for the Fall Semester.'),
('Winter Vacation', '2024-12-15', '2025-01-05', 'Holiday', 'Winter 2024', 'Winter break for students.'),
('Riviera - Sports and Cultural Fest', '2025-02-13', '2025-02-16', 'Event', 'Winter 2024', 'Annual international sports and cultural festival.');

-- 4. Hostel Details
INSERT INTO hostel_details (block_name, gender, room_types, ac_available, annual_fee_ac, annual_fee_non_ac, mess_fee_special, mess_fee_veg, mess_fee_non_veg) VALUES
('A Block (Mens)', 'Mens', '1 Bed, 2 Bed, 3 Bed, 4 Bed, 6 Bed', FALSE, NULL, 65000, 75000, 58000, 65000),
('B Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed, 6 Bed', TRUE, 105000, 70000, 75000, 58000, 65000),
('B Annex (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 110000, NULL, 75000, 58000, 65000),
('C Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed, 6 Bed', TRUE, 105000, 70000, 75000, 58000, 65000),
('D Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', FALSE, NULL, 68000, 75000, 58000, 65000),
('D Annex (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', FALSE, NULL, 68000, 75000, 58000, 65000),
('E Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 110000, 75000, 75000, 58000, 65000),
('F Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 110000, 75000, 75000, 58000, 65000),
('G Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 115000, 80000, 75000, 58000, 65000),
('H Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 115000, 80000, 75000, 58000, 65000),
('J Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 115000, 80000, 75000, 58000, 65000),
('K Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 120000, 85000, 75000, 58000, 65000),
('L Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', FALSE, NULL, 75000, 75000, 58000, 65000),
('M Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 120000, 85000, 75000, 58000, 65000),
('M Annex (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 125000, NULL, 75000, 58000, 65000),
('N Block (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 120000, 85000, 75000, 58000, 65000),
('N Annex (Mens)', 'Mens', '2 Bed, 3 Bed, 4 Bed', TRUE, 125000, NULL, 75000, 58000, 65000),
('P Block (Mens)', 'Mens', '1 Bed, 2 Bed, 3 Bed, 4 Bed', TRUE, 125000, 90000, 75000, 58000, 65000),
('Q Block (Mens)', 'Mens', '1 Bed, 2 Bed, 3 Bed, 4 Bed, 6 Bed', TRUE, 130000, 95000, 75000, 58000, 65000),
('R Block (Mens)', 'Mens', '1 Bed, 2 Bed, 3 Bed, 4 Bed', TRUE, 135000, NULL, 75000, 58000, 65000),
('S Block (Mens)', 'Mens', '1 Bed, 2 Bed, 3 Bed, 4 Bed', TRUE, 140000, NULL, 75000, 58000, 65000),
('T Block (Mens)', 'Mens', '1 Bed, 2 Bed, 3 Bed, 4 Bed', TRUE, 145000, NULL, 75000, 58000, 65000),
('A Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed, 6 Bed', FALSE, NULL, 65000, 75000, 58000, 65000),
('B Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed, 6 Bed', FALSE, NULL, 65000, 75000, 58000, 65000),
('C Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed, 6 Bed', FALSE, NULL, 68000, 75000, 58000, 65000),
('D Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed, 6 Bed', FALSE, NULL, 68000, 75000, 58000, 65000),
('E Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed, 6 Bed', TRUE, 125000, 85000, 75000, 58000, 65000),
('F Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed, 6 Bed', TRUE, 125000, 85000, 75000, 58000, 65000),
('G Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed', TRUE, 130000, 90000, 75000, 58000, 65000),
('H Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed', TRUE, 130000, 90000, 75000, 58000, 65000),
('J Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed', TRUE, 135000, NULL, 75000, 58000, 65000),
('RGT H Block (Womens)', 'Womens', '1 Bed, 2 Bed, 3 Bed', TRUE, 140000, NULL, 75000, 58000, 65000),
('LH GH (Annex) Block (Womens)', 'Womens', '2 Bed, 3 Bed, 4 Bed', TRUE, 130000, NULL, 75000, 58000, 65000);

-- 5. Campus Locations
INSERT INTO campus_locations (location_name, category, description, landmark, operating_hours) VALUES
('Main Building (MB)', 'Administrative', 'Houses the Chancellors office, key administrative departments, and some core engineering labs.', 'Near the main entrance gate', '08:00 AM - 06:00 PM'),
('Silver Jubilee Tower (SJT)', 'Academic', 'A massive academic block primarily hosting the School of Computer Science and Engineering (SCOPE). Contains large lecture halls, smart classrooms, and advanced computing labs.', 'Central Campus', '08:00 AM - 08:00 PM'),
('Technology Tower (TT)', 'Academic', 'Houses the School of Electronics Engineering (SENSE) and mechanical labs. A multi-storey circular building.', 'Adjacent to Main Building', '08:00 AM - 08:00 PM'),
('S.M. Narayanan Building (SMV)', 'Academic', 'Hosts the School of Electrical Engineering (SELECT) and management programs.', 'Near TT', '08:00 AM - 08:00 PM'),
('Periyar Central Library', 'Facility', 'Spread over a large area, it houses hundreds of thousands of books, journals, research papers, and digital resources.', 'Opposite to Food Court', '08:00 AM - 12:00 AM'),
('Anna Auditorium', 'Facility', 'The main auditorium of the campus, capable of seating thousands, used for large events, conferences, and convocations.', 'Near Main Building', 'Event based'),
('Food Court (FC)', 'Food', 'Multi-cuisine food court catering to thousands of students featuring multiple vendors including Dominos, North Indian, South Indian, and Chinese stalls.', 'Near Mens Hostel Q Block', '07:30 AM - 11:30 PM'),
('Outdoor Stadium', 'Facility', 'Large sports complex including a cricket ground, football field, and athletic tracks.', 'Near Mens Hostels', '05:30 AM - 09:00 PM');

-- 6. Hostel Contact Info
INSERT INTO hostel_contact_info (block_code, block_name, gender, landline_number, email) VALUES
('MH A', 'ALBERT EINSTEIN', 'Mens', '0416 220 2531', 'mhablock@vit.ac.in'),
('MH B', 'SWAMI VIVEKANANDA', 'Mens', '0416 220 2532', 'mhbblock@vit.ac.in'),
('MH B ANNEX', 'SWAMI VIVEKANANDA - B ANNEX', 'Mens', '0416 220 2533', 'mhbannex@vit.ac.in'),
('MH C', 'RABINDRANATH TAGORE', 'Mens', '0416 220 2534', 'mhcblock@vit.ac.in'),
('MH D', 'NELSON MANDELA', 'Mens', '0416 220 2535', 'mhdblock@vit.ac.in'),
('MH D ANNEX', 'NELSON MANDELA - D ANNEX', 'Mens', '0416 220 2536', 'mhdannex@vit.ac.in'),
('MH E', 'SIR C.V.RAMAN', 'Mens', '0416 220 2537', 'mheblock@vit.ac.in'),
('MH F', 'RAMANUJAM', 'Mens', '0416 220 2538', 'mhfblock@vit.ac.in'),
('MH G', 'SOCRATES', 'Mens', '0416 220 2539', 'mhgblock@vit.ac.in'),
('MH H', 'JOHN F KENNEDY', 'Mens', '0416 220 2540', 'mhhblock@vit.ac.in'),
('MH J', 'JOHN F KENNEDY', 'Mens', '0416 220 2541', 'mhjblock@vit.ac.in'),
('MH K', 'Dr. SARVEPALLI RADHAKRISHNAN', 'Mens', '0416 220 2542', 'mhkblock@vit.ac.in'),
('MH L', 'NETAJI SUBHAS CHANDRA BOSE', 'Mens', '0416 220 2543', 'mhlblock@vit.ac.in'),
('MH M', 'QUAID-E-MILLAT MUHAMMED ISMAIL', 'Mens', '0416 220 2544', 'mhmblock@vit.ac.in'),
('MH M ANNEX', 'QUAID-E-MILLAT MUHAMMED ISMAIL - M ANNEX', 'Mens', '0416 220 2545', 'mhmannexblock@vit.ac.in'),
('MH N', 'CHARLES DARWIN', 'Mens', '0416 220 2546', 'mhnblock@vit.ac.in'),
('MH N ANNEX', 'CHARLES DARWIN - N ANNEX', 'Mens', '0416 220 2564', 'mhannexblock@vit.ac.in'),
('MH P', 'SARDAR PATEL', 'Mens', '0416 220 2547', 'mhpblock@vit.ac.in'),
('MH Q', 'VAJPAYEE BLOCK', 'Mens', '0416 220 2548', 'mhqblock@vit.ac.in'),
('MH R', 'MUTHAMIZH ARIGNAR KALAIGNAR M.KARUNANIDHI', 'Mens', '0416 220 2549', 'mhrblock@vit.ac.in'),
('MH S', 'ABDUL KALAM BLOCK', 'Mens', '0416 220 2550', 'mhsblock@vit.ac.in'),
('MH T', 'JAGADISH CHANDRA BOSE BLOCK', 'Mens', '0416 220 2551', 'mhtblock@vit.ac.in'),

-- 7. Ladies Hostel Block Contacts
('LH A', 'LH A Block', 'Womens', '0416 220 2669', 'lh@vit.ac.in'),
('LH B', 'LH B Block', 'Womens', '0416 220 2670', 'lh@vit.ac.in'),
('LH C', 'LH C Block', 'Womens', '0416 220 2703', 'lh@vit.ac.in'),
('LH D', 'LH D Block', 'Womens', '0416 220 2704', 'lh@vit.ac.in'),
('LH E', 'LH E Block', 'Womens', '0416 220 2705', 'lh@vit.ac.in'),
('LH F', 'LH F Block', 'Womens', '0416 220 2705', 'lh@vit.ac.in'),
('LH G', 'LH G Block', 'Womens', '0416 220 2892', 'lh@vit.ac.in'),
('LH H', 'LH H Block', 'Womens', '0416 220 2894', 'lh@vit.ac.in'),
('LH J', 'LH J Block', 'Womens', '0416 220 2896', 'lh@vit.ac.in'),
('RGT H', 'RGT H Block', 'Womens', '0416 220 5003', 'lh@vit.ac.in'),
('LH GH (Annex)', 'LH GH (Annex) Block', 'Womens', '0416 220 2244', 'lh@vit.ac.in');

-- 8. Hostel Administration Contacts
INSERT INTO hostel_admin_contacts (hostel_type, role_name, officer_name, email, phone_number) VALUES
('Mens', 'Director, Men''s Hostel', 'Dr. M. Shiva Shankar', 'director.mh@vit.ac.in', '0416 - 220 2520'),
('Mens', 'Chief Warden, Men''s Hostel', 'Dr. R. Mohanasundaram', 'cw.mh@vit.ac.in', '0416 - 220 2521'),
('Mens', 'Associate Chief Warden, Men''s Hostel', 'Dr. S. Sivakumar', 'acw.mh@vit.ac.in', '0416 - 220 2522'),
('Mens', 'Associate Chief Warden, Men''s Hostel', 'Dr. A. Sathiavelu', 'acw1.mh@vit.ac.in', '0416 - 220 2522'),
('Mens', 'Warden (Discipline)', 'Dr. S. Dinesh Kumar', 'warden.discipline@vit.ac.in', '0416 - 220 2528'),
('Mens', 'Warden (Attendance)', 'Dr. Senthilnathan P', 'warden.attendance@vit.ac.in', '0416 - 220 2528'),
('Mens', 'Warden (Food)', 'Dr. Hemadri Reddy Reganti', 'warden.food@vit.ac.in', '0416 - 220 2528'),
('Mens', 'Warden (Events)', 'Dr. Karthikeyan J', 'warden.events@vit.ac.in', '0416 - 220 2528'),
('Mens', 'Administrative Officer - Men''s Hostel', 'Mr. Kumaravel P', 'ao.mh@vit.ac.in', '0416 - 220 2523'),
('Mens', 'Manager, Men''s Hostel', 'Mr. K. Ravichandran', 'manager.mh@vit.ac.in', '0416 - 220 2523'),
('Mens', 'Assistant Manager - Food Men''s Hostel', 'Mr. D. Varadharajan', 'asstmanager.food@vit.ac.in', '0416 - 220 2526'),
('Mens', 'Assistant Manager - 1 Men''s Hostel', 'Mr. Bhoobalan K', 'asstmanager1.mh@vit.ac.in', '0416 - 220 2526'),
('Mens', 'Assistant Manager - 2 Men''s Hostel', 'Mr. Chidambaram N', 'asstmanager2.mh@vit.ac.in', '0416 - 220 2525'),
('Mens', 'Men''s Hostel Office Staff', 'Mr. R. Senthil Kumar, Mr. S. Ramalingam, Mr. Venkatesan S, Mr. K.R. Shankar Ganesh, Mr. Samuvel A', NULL, '0416 - 220 2525 / 2526'),
('Mens', 'Men''s Hostel Office', 'Senior Supervisor''s (24 hours X 7 days)', NULL, '0416 - 220 2524'),
('Mens', 'Men''s Hostel Office - Security Guard', 'Security Guard (24 hours X 7 days)', NULL, '0416 - 220 2527'),
('Womens', 'Director, Ladies Hostels', 'Dr. P. Deepa Sankar', 'director.lh@vit.ac.in', '0416 - 220 2712'),
('Womens', 'Chief Warden, Ladies Hostels', 'Dr. G. S. Nirmala', 'cw.lh@vit.ac.in', '0416 - 220 2713'),
('Womens', 'Associate Chief Warden', 'Dr. S. Mythili', 'acw.lh@vit.ac.in', '0416 - 220 2895'),
('Womens', 'Hostel Manager', 'Ms. R. Reshma', 'manager.lh@vit.ac.in', '0416 - 220 2893'),
('Womens', 'Assistant Manager', 'Dr. K. Saranya', 'lh.am@vit.ac.in', '0416 - 220 2706'),
('Womens', 'Assistant Manager', 'Ms. S. Dhanam', 'lh.am1@vit.ac.in', '0416 - 220 2710'),
('Womens', 'Section Supervisor', 'Ms. G. Subbulakshmi', 'lh@vit.ac.in', '0416 - 220 2710 / 2711'),
('Womens', 'Transport Supervisor', 'Ms. R. Padma (Residential Block Supervisor)', 'padma.r@vit.ac.in', '9488839864');

-- 9. Campus Outlets (Food, Shops, Supermarkets, Tuck Shops)
INSERT INTO campus_outlets (outlet_name, category, location, operating_hours, specialties) VALUES
('KC Food Court (KC Foods)', 'Food Court', 'Near Silver Jubilee Tower (SJT)', '09:00 AM - 11:30 PM', 'Multi-cuisine food outlets, juices, milkshakes, quick snacks, veg & non-veg options'),
('DC Food Court (DC)', 'Food Court', 'Near Technology Tower (TT)', '07:00 AM - 11:00 PM', 'South Indian breakfast, North Indian meals, Chinese fast food, pocket-friendly student choices'),
('Main Food Court (FC)', 'Food Court', 'Near Mens Hostel Q Block', '07:30 AM - 11:30 PM', 'Domino''s Pizza, Subway, multi-cuisine dinner stalls, dessert counters'),
('SJT Food Court', 'Food Court', 'Silver Jubilee Tower (SJT) Basement / Ground Floor', '08:30 AM - 06:00 PM', 'Quick lunch meals, sandwiches, samosas, tea, coffee, fresh fruit juices'),
('Enzo Cafe', 'Cafe', 'Near Men''s Hostel blocks', '09:00 AM - 11:00 PM', 'Premium milkshakes, Oreo shakes, Belgian waffles, burgers, fries, quick bites'),
('Nescafe Outlets', 'Cafe', 'All over campus (SJT, TT, MB, Mens & Ladies Hostels)', '08:00 AM - 10:30 PM', 'Hot and cold coffee, iced tea, Maggi noodles, instant snacks, cookies'),
('All Mart Supermarket', 'Supermarket', 'Near Ladies Hostel and Outside VIT Main Gate', '08:00 AM - 10:30 PM', 'Groceries, chips, soft drinks, personal care products, stationery, bed sheets, pillows, basic household goods'),
('Hostel Tuck Shops', 'Hostel Shop', 'Inside every Men''s Hostel (MH A-T) and Ladies'' Hostel (LH A-J) block', '04:00 PM - 12:00 AM', 'Late-night snacks, soft drinks, Maggi, biscuits, water, essential stationery'),
('Domino''s Pizza', 'Quick Bites', 'Near Silver Jubilee Tower (SJT)', '11:00 AM - 11:00 PM', 'Pizzas, garlic bread, pasta, desserts'),
('Subway', 'Quick Bites', 'Near Men''s Hostel blocks', '10:00 AM - 11:00 PM', 'Fresh sandwiches, salads, cookies, customized sub choices'),
('SJT Stationery & Xerox', 'Supermarket', 'SJT Ground Floor', '08:30 AM - 07:00 PM', 'Photocopying, printing, records, assignments, textbooks, custom engineering design kits, general stationery'),
('Laundromat Services', 'Supermarket', 'Near major hostel blocks (MH Q, LH area)', '09:00 AM - 08:00 PM', 'Washing, drying, ironing services for hostel students');
