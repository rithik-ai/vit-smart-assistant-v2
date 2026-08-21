import { supabase } from '@/lib/supabase';
import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

// Initialize the Groq client using the OpenAI provider setup
const groq = createOpenAI({
  baseURL: 'https://api.groq.com/openai/v1',
  apiKey: process.env.OPENAI_API_KEY || process.env.GROQ_API_KEY,
});

// Seed Data Local Fallback Dataset
const LOCAL_FACULTY = [
  { name: 'Dr. G. Viswanathan', department: 'Administration', designation: 'Founder and Chancellor', email: 'chancellor@vit.ac.in', cabin_number: 'Main Block, 1st Floor', research_interests: 'Higher Education Administration, Public Policy' },
  { name: 'Mr. Sankar Viswanathan', department: 'Administration', designation: 'Vice President', email: 'vp.sankar@vit.ac.in', cabin_number: 'Main Block', research_interests: 'Educational Leadership' },
  { name: 'Dr. V.S. Kanchana Bhaaskaran', department: 'Administration', designation: 'Vice Chancellor', email: 'vc@vit.ac.in', cabin_number: 'Main Block', research_interests: 'Academic Planning and Administration' },
  { name: 'Dr. Partha Sharathi Mallick', department: 'Administration', designation: 'Pro-Vice Chancellor', email: 'provc@vit.ac.in', cabin_number: 'Main Block', research_interests: 'Engineering Education' },
  { name: 'Dr. T. Jayabarathi', department: 'Administration', designation: 'Registrar', email: 'registrar@vit.ac.in', cabin_number: 'Main Block', research_interests: 'Academic Affairs' },
  { name: 'Dr. R. Ganesan', department: 'SCOPE', designation: 'Dean', email: 'dean.scope@vit.ac.in', cabin_number: 'SJT 101', research_interests: 'Data Analytics, Network Security' },
  { name: 'Dr. John Singh K.', department: 'SCOPE', designation: 'Professor', email: 'john.singh@vit.ac.in', cabin_number: 'SJT 305', research_interests: 'Machine Learning, Bioinformatics' },
  { name: 'Dr. S. Sivagami', department: 'SENSE', designation: 'Dean', email: 'dean.sense@vit.ac.in', cabin_number: 'TT 302', research_interests: 'VLSI Design, Embedded Systems' },
  { name: 'Dr. Sudhakar R.', department: 'SELECT', designation: 'Professor', email: 'sudhakar.r@vit.ac.in', cabin_number: 'SMV 104', research_interests: 'Power Electronics, Control Systems' },
  { name: 'SONAM SHRIVASTAVA', department: 'SELECT', designation: 'Assistant Professor Sr. Grade 2', email: 'sonam.shrivastava@vit.ac.in', cabin_number: 'SJT 525', research_interests: 'Electrical Engineering, Power Systems' },
  { name: 'JAGADEESAN S', department: 'SCOPE', designation: 'Assistant Professor Sr. Grade 2', email: 's.jagadeesan@vit.ac.in', cabin_number: 'PRP BLOCK 217-12', research_interests: 'Computer Science, Information Systems' },
  { name: 'MALATHY E', department: 'SCOPE', designation: 'Assistant Professor Sr. Grade 1', email: 'e.malathy@vit.ac.in', cabin_number: 'SJT-116-A16', research_interests: 'Computer Science, Software Engineering' },
  { name: 'VANISHREE J', department: 'SELECT', designation: 'Assistant Professor Sr. Grade 2', email: 'j.vanishree@vit.ac.in', cabin_number: 'TT031', research_interests: 'Electrical Engineering, Power Electronics' },
  { name: 'RAJALEKSHMI K', department: 'SSL', designation: 'Assistant Professor Grade 1', email: 'rajalekshmi.k@vit.ac.in', cabin_number: 'TT-116', research_interests: 'Social Sciences, Languages' },
  { name: 'SRIRAM G', department: 'SSL', designation: 'Associate Professor Grade 1', email: 'sriram.g@vit.ac.in', cabin_number: 'SJT - 111 A 25', research_interests: 'Languages, Social Sciences' },
  { name: 'CLEMENT J', department: 'SAS', designation: 'Assistant Professor Sr. Grade 1', email: 'clement.j@vit.ac.in', cabin_number: 'SJT ANNEX 201-B', research_interests: 'Advanced Sciences, Mathematics' }
];

const LOCAL_FEES = [
  { program_name: 'B.Tech - Group A (Bioengineering, Biotechnology, Chemical, Civil, EEE)', admission_fee: 3000, tuition_fee_category_1: 173000, tuition_fee_category_2: 233000, tuition_fee_category_3: 343000, caution_deposit: 3000, academic_year: '2024-2025' },
  { program_name: 'B.Tech - Group B (CSE, ECE, Mechanical, IT)', admission_fee: 3000, tuition_fee_category_1: 195000, tuition_fee_category_2: 307000, tuition_fee_category_3: 405000, caution_deposit: 3000, academic_year: '2024-2025' },
  { program_name: 'B.Tech Computer Science and Engineering (Bioinformatics)', admission_fee: 3000, tuition_fee_category_1: 195000, tuition_fee_category_2: 307000, tuition_fee_category_3: 405000, caution_deposit: 3000, academic_year: '2024-2025' },
  { program_name: 'B.Tech Electronics and Communication Engineering', admission_fee: 3000, tuition_fee_category_1: 195000, tuition_fee_category_2: 307000, tuition_fee_category_3: 405000, caution_deposit: 3000, academic_year: '2024-2025' }
];

const LOCAL_CALENDAR = [
  { event_name: 'Commencement of Fall Semester Classes (Senior Students)', start_date: '2024-07-22', end_date: '2024-07-22', event_type: 'Instructional', semester: 'Fall 2024', description: 'First day of classes for all returning undergraduate and postgraduate students.' },
  { event_name: 'Independence Day', start_date: '2024-08-15', end_date: '2024-08-15', event_type: 'Holiday', semester: 'Fall 2024', description: 'National Holiday' },
  { event_name: 'Continuous Assessment Test (CAT) I', start_date: '2024-09-02', end_date: '2024-09-09', event_type: 'Exam', semester: 'Fall 2024', description: 'First term assessment exams.' },
  { event_name: 'GraVITas - Tech Fest', start_date: '2024-09-27', end_date: '2024-09-29', event_type: 'Event', semester: 'Fall 2024', description: 'Annual international techno-management festival of VIT.' },
  { event_name: 'Continuous Assessment Test (CAT) II', start_date: '2024-10-21', end_date: '2024-10-28', event_type: 'Exam', semester: 'Fall 2024', description: 'Second term assessment exams.' },
  { event_name: 'Diwali Holidays', start_date: '2024-10-31', end_date: '2024-11-03', event_type: 'Holiday', semester: 'Fall 2024', description: 'Festival of Lights holiday break.' },
  { event_name: 'Term End Examinations (FAT)', start_date: '2024-11-25', end_date: '2024-12-14', event_type: 'Exam', semester: 'Fall 2024', description: 'Final assessment tests for the Fall Semester.' },
  { event_name: 'Winter Vacation', start_date: '2024-12-15', end_date: '2025-01-05', event_type: 'Holiday', semester: 'Winter 2024', description: 'Winter break for students.' },
  { event_name: 'Riviera - Sports and Cultural Fest', start_date: '2025-02-13', end_date: '2025-02-16', event_type: 'Event', semester: 'Winter 2024', description: 'Annual international sports and cultural festival.' }
];

const LOCAL_HOSTELS = [
  { block_name: 'A Block (Mens)', gender: 'Mens', room_types: '1 Bed, 2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: false, annual_fee_ac: null, annual_fee_non_ac: 65000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'B Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: true, annual_fee_ac: 105000, annual_fee_non_ac: 70000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'B Annex (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 110000, annual_fee_non_ac: null, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'C Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: true, annual_fee_ac: 105000, annual_fee_non_ac: 70000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'D Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: false, annual_fee_ac: null, annual_fee_non_ac: 68000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'D Annex (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: false, annual_fee_ac: null, annual_fee_non_ac: 68000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'E Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 110000, annual_fee_non_ac: 75000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'F Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 110000, annual_fee_non_ac: 75000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'G Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 115000, annual_fee_non_ac: 80000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'H Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 115000, annual_fee_non_ac: 80000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'J Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 115000, annual_fee_non_ac: 80000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'K Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 120000, annual_fee_non_ac: 85000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'L Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: false, annual_fee_ac: null, annual_fee_non_ac: 75000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'M Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 120000, annual_fee_non_ac: 85000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'M Annex (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 125000, annual_fee_non_ac: null, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'N Block (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 120000, annual_fee_non_ac: 85000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'N Annex (Mens)', gender: 'Mens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 125000, annual_fee_non_ac: null, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'P Block (Mens)', gender: 'Mens', room_types: '1 Bed, 2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 125000, annual_fee_non_ac: 90000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'Q Block (Mens)', gender: 'Mens', room_types: '1 Bed, 2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: true, annual_fee_ac: 130000, annual_fee_non_ac: 95000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'R Block (Mens)', gender: 'Mens', room_types: '1 Bed, 2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 135000, annual_fee_non_ac: null, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'S Block (Mens)', gender: 'Mens', room_types: '1 Bed, 2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 140000, annual_fee_non_ac: null, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'T Block (Mens)', gender: 'Mens', room_types: '1 Bed, 2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 145000, annual_fee_non_ac: null, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'A Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: false, annual_fee_ac: null, annual_fee_non_ac: 65000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'B Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: false, annual_fee_ac: null, annual_fee_non_ac: 65000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'C Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: false, annual_fee_ac: null, annual_fee_non_ac: 68000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'D Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: false, annual_fee_ac: null, annual_fee_non_ac: 68000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'E Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: true, annual_fee_ac: 125000, annual_fee_non_ac: 85000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'F Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed, 6 Bed', ac_available: true, annual_fee_ac: 125000, annual_fee_non_ac: 85000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'G Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 130000, annual_fee_non_ac: 90000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'H Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 130000, annual_fee_non_ac: 90000, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'J Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 135000, annual_fee_non_ac: null, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'RGT H Block (Womens)', gender: 'Womens', room_types: '1 Bed, 2 Bed, 3 Bed', ac_available: true, annual_fee_ac: 140000, annual_fee_non_ac: null, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 },
  { block_name: 'LH GH (Annex) Block (Womens)', gender: 'Womens', room_types: '2 Bed, 3 Bed, 4 Bed', ac_available: true, annual_fee_ac: 130000, annual_fee_non_ac: null, mess_fee_special: 75000, mess_fee_veg: 58000, mess_fee_non_veg: 65000 }
];

const LOCAL_HOSTEL_CONTACTS = [
  { block_code: 'MH A', block_name: 'ALBERT EINSTEIN', gender: 'Mens', landline_number: '0416 220 2531', email: 'mhablock@vit.ac.in' },
  { block_code: 'MH B', block_name: 'SWAMI VIVEKANANDA', gender: 'Mens', landline_number: '0416 220 2532', email: 'mhbblock@vit.ac.in' },
  { block_code: 'MH B ANNEX', block_name: 'SWAMI VIVEKANANDA - B ANNEX', gender: 'Mens', landline_number: '0416 220 2533', email: 'mhbannex@vit.ac.in' },
  { block_code: 'MH C', block_name: 'RABINDRANATH TAGORE', gender: 'Mens', landline_number: '0416 220 2534', email: 'mhcblock@vit.ac.in' },
  { block_code: 'MH D', block_name: 'NELSON MANDELA', gender: 'Mens', landline_number: '0416 220 2535', email: 'mhdblock@vit.ac.in' },
  { block_code: 'MH D ANNEX', block_name: 'NELSON MANDELA - D ANNEX', gender: 'Mens', landline_number: '0416 220 2536', email: 'mhdannex@vit.ac.in' },
  { block_code: 'MH E', block_name: 'SIR C.V.RAMAN', gender: 'Mens', landline_number: '0416 220 2537', email: 'mheblock@vit.ac.in' },
  { block_code: 'MH F', block_name: 'RAMANUJAM', gender: 'Mens', landline_number: '0416 220 2538', email: 'mhfblock@vit.ac.in' },
  { block_code: 'MH G', block_name: 'SOCRATES', gender: 'Mens', landline_number: '0416 220 2539', email: 'mhgblock@vit.ac.in' },
  { block_code: 'MH H', block_name: 'JOHN F KENNEDY', gender: 'Mens', landline_number: '0416 220 2540', email: 'mhhblock@vit.ac.in' },
  { block_code: 'MH J', block_name: 'JOHN F KENNEDY', gender: 'Mens', landline_number: '0416 220 2541', email: 'mhjblock@vit.ac.in' },
  { block_code: 'MH K', block_name: 'Dr. SARVEPALLI RADHAKRISHNAN', gender: 'Mens', landline_number: '0416 220 2542', email: 'mhkblock@vit.ac.in' },
  { block_code: 'MH L', block_name: 'NETAJI SUBHAS CHANDRA BOSE', gender: 'Mens', landline_number: '0416 220 2543', email: 'mhlblock@vit.ac.in' },
  { block_code: 'MH M', block_name: 'QUAID-E-MILLAT MUHAMMED ISMAIL', gender: 'Mens', landline_number: '0416 220 2544', email: 'mhmblock@vit.ac.in' },
  { block_code: 'MH M ANNEX', block_name: 'QUAID-E-MILLAT MUHAMMED ISMAIL - M ANNEX', gender: 'Mens', landline_number: '0416 220 2545', email: 'mhmannexblock@vit.ac.in' },
  { block_code: 'MH N', block_name: 'CHARLES DARWIN', gender: 'Mens', landline_number: '0416 220 2546', email: 'mhnblock@vit.ac.in' },
  { block_code: 'MH N ANNEX', block_name: 'CHARLES DARWIN - N ANNEX', gender: 'Mens', landline_number: '0416 220 2564', email: 'mhannexblock@vit.ac.in' },
  { block_code: 'MH P', block_name: 'SARDAR PATEL', gender: 'Mens', landline_number: '0416 220 2547', email: 'mhpblock@vit.ac.in' },
  { block_code: 'MH Q', block_name: 'VAJPAYEE BLOCK', gender: 'Mens', landline_number: '0416 220 2548', email: 'mhqblock@vit.ac.in' },
  { block_code: 'MH R', block_name: 'MUTHAMIZH ARIGNAR KALAIGNAR M.KARUNANIDHI', gender: 'Mens', landline_number: '0416 220 2549', email: 'mhrblock@vit.ac.in' },
  { block_code: 'MH S', block_name: 'ABDUL KALAM BLOCK', gender: 'Mens', landline_number: '0416 220 2550', email: 'mhsblock@vit.ac.in' },
  { block_code: 'MH T', block_name: 'JAGADISH CHANDRA BOSE BLOCK', gender: 'Mens', landline_number: '0416 220 2551', email: 'mhtblock@vit.ac.in' },
  // Ladies Hostel Block Contacts
  { block_code: 'LH A', block_name: 'LH A Block', gender: 'Womens', landline_number: '0416 220 2669', email: 'lh@vit.ac.in' },
  { block_code: 'LH B', block_name: 'LH B Block', gender: 'Womens', landline_number: '0416 220 2670', email: 'lh@vit.ac.in' },
  { block_code: 'LH C', block_name: 'LH C Block', gender: 'Womens', landline_number: '0416 220 2703', email: 'lh@vit.ac.in' },
  { block_code: 'LH D', block_name: 'LH D Block', gender: 'Womens', landline_number: '0416 220 2704', email: 'lh@vit.ac.in' },
  { block_code: 'LH E', block_name: 'LH E Block', gender: 'Womens', landline_number: '0416 220 2705', email: 'lh@vit.ac.in' },
  { block_code: 'LH F', block_name: 'LH F Block', gender: 'Womens', landline_number: '0416 220 2705', email: 'lh@vit.ac.in' },
  { block_code: 'LH G', block_name: 'LH G Block', gender: 'Womens', landline_number: '0416 220 2892', email: 'lh@vit.ac.in' },
  { block_code: 'LH H', block_name: 'LH H Block', gender: 'Womens', landline_number: '0416 220 2894', email: 'lh@vit.ac.in' },
  { block_code: 'LH J', block_name: 'LH J Block', gender: 'Womens', landline_number: '0416 220 2896', email: 'lh@vit.ac.in' },
  { block_code: 'RGT H', block_name: 'RGT H Block', gender: 'Womens', landline_number: '0416 220 5003', email: 'lh@vit.ac.in' },
  { block_code: 'LH GH (Annex)', block_name: 'LH GH (Annex) Block', gender: 'Womens', landline_number: '0416 220 2244', email: 'lh@vit.ac.in' }
];

const LOCAL_HOSTEL_ADMIN_CONTACTS = [
  // Men's Hostel Admin
  { hostel_type: 'Mens', role_name: 'Director, Men\'s Hostel', officer_name: 'Dr. M. Shiva Shankar', email: 'director.mh@vit.ac.in', phone_number: '0416 - 220 2520' },
  { hostel_type: 'Mens', role_name: 'Chief Warden, Men\'s Hostel', officer_name: 'Dr. R. Mohanasundaram', email: 'cw.mh@vit.ac.in', phone_number: '0416 - 220 2521' },
  { hostel_type: 'Mens', role_name: 'Associate Chief Warden, Men\'s Hostel', officer_name: 'Dr. S. Sivakumar', email: 'acw.mh@vit.ac.in', phone_number: '0416 - 220 2522' },
  { hostel_type: 'Mens', role_name: 'Associate Chief Warden, Men\'s Hostel', officer_name: 'Dr. A. Sathiavelu', email: 'acw1.mh@vit.ac.in', phone_number: '0416 - 220 2522' },
  { hostel_type: 'Mens', role_name: 'Warden (Discipline)', officer_name: 'Dr. S. Dinesh Kumar', email: 'warden.discipline@vit.ac.in', phone_number: '0416 - 220 2528' },
  { hostel_type: 'Mens', role_name: 'Warden (Attendance)', officer_name: 'Dr. Senthilnathan P', email: 'warden.attendance@vit.ac.in', phone_number: '0416 - 220 2528' },
  { hostel_type: 'Mens', role_name: 'Warden (Food)', officer_name: 'Dr. Hemadri Reddy Reganti', email: 'warden.food@vit.ac.in', phone_number: '0416 - 220 2528' },
  { hostel_type: 'Mens', role_name: 'Warden (Events)', officer_name: 'Dr. Karthikeyan J', email: 'warden.events@vit.ac.in', phone_number: '0416 - 220 2528' },
  { hostel_type: 'Mens', role_name: 'Administrative Officer - Men\'s Hostel', officer_name: 'Mr. Kumaravel P', email: 'ao.mh@vit.ac.in', phone_number: '0416 - 220 2523' },
  { hostel_type: 'Mens', role_name: 'Manager, Men\'s Hostel', officer_name: 'Mr. K. Ravichandran', email: 'manager.mh@vit.ac.in', phone_number: '0416 - 220 2523' },
  { hostel_type: 'Mens', role_name: 'Assistant Manager - Food Men\'s Hostel', officer_name: 'Mr. D. Varadharajan', email: 'asstmanager.food@vit.ac.in', phone_number: '0416 - 220 2526' },
  { hostel_type: 'Mens', role_name: 'Assistant Manager - 1 Men\'s Hostel', officer_name: 'Mr. Bhoobalan K', email: 'asstmanager1.mh@vit.ac.in', phone_number: '0416 - 220 2526' },
  { hostel_type: 'Mens', role_name: 'Assistant Manager - 2 Men\'s Hostel', officer_name: 'Mr. Chidambaram N', email: 'asstmanager2.mh@vit.ac.in', phone_number: '0416 - 220 2525' },
  { hostel_type: 'Mens', role_name: 'Men\'s Hostel Office Staff', officer_name: 'Mr. R. Senthil Kumar, Mr. S. Ramalingam, Mr. Venkatesan S, Mr. K.R. Shankar Ganesh, Mr. Samuvel A', email: null, phone_number: '0416 - 220 2525 / 2526' },
  { hostel_type: 'Mens', role_name: 'Men\'s Hostel Office', officer_name: 'Senior Supervisor\'s (24 hours X 7 days)', email: null, phone_number: '0416 - 220 2524' },
  { hostel_type: 'Mens', role_name: 'Men\'s Hostel Office - Security Guard', officer_name: 'Security Guard (24 hours X 7 days)', email: null, phone_number: '0416 - 220 2527' },
  // Ladies Hostel Admin
  { hostel_type: 'Womens', role_name: 'Director, Ladies Hostels', officer_name: 'Dr. P. Deepa Sankar', email: 'director.lh@vit.ac.in', phone_number: '0416 - 220 2712' },
  { hostel_type: 'Womens', role_name: 'Chief Warden, Ladies Hostels', officer_name: 'Dr. G. S. Nirmala', email: 'cw.lh@vit.ac.in', phone_number: '0416 - 220 2713' },
  { hostel_type: 'Womens', role_name: 'Associate Chief Warden', officer_name: 'Dr. S. Mythili', email: 'acw.lh@vit.ac.in', phone_number: '0416 - 220 2895' },
  { hostel_type: 'Womens', role_name: 'Hostel Manager', officer_name: 'Ms. R. Reshma', email: 'manager.lh@vit.ac.in', phone_number: '0416 - 220 2893' },
  { hostel_type: 'Womens', role_name: 'Assistant Manager', officer_name: 'Dr. K. Saranya', email: 'lh.am@vit.ac.in', phone_number: '0416 - 220 2706' },
  { hostel_type: 'Womens', role_name: 'Assistant Manager', officer_name: 'Ms. S. Dhanam', email: 'lh.am1@vit.ac.in', phone_number: '0416 - 220 2710' },
  { hostel_type: 'Womens', role_name: 'Section Supervisor', officer_name: 'Ms. G. Subbulakshmi', email: 'lh@vit.ac.in', phone_number: '0416 - 220 2710 / 2711' },
  { hostel_type: 'Womens', role_name: 'Transport Supervisor', officer_name: 'Ms. R. Padma (Residential Block Supervisor)', email: 'padma.r@vit.ac.in', phone_number: '9488839864' }
];

const LOCAL_LOCATIONS = [
  { location_name: 'Main Building (MB)', category: 'Administrative', description: 'Houses the Chancellors office, key administrative departments, and some core engineering labs.', landmark: 'Near the main entrance gate', operating_hours: '08:00 AM - 06:00 PM' },
  { location_name: 'Silver Jubilee Tower (SJT)', category: 'Academic', description: 'A massive academic block primarily hosting the School of Computer Science and Engineering (SCOPE). Contains large lecture halls, smart classrooms, and advanced computing labs.', landmark: 'Central Campus', operating_hours: '08:00 AM - 08:00 PM' },
  { location_name: 'Technology Tower (TT)', category: 'Academic', description: 'Houses the School of Electronics Engineering (SENSE) and mechanical labs. A multi-storey circular building.', landmark: 'Adjacent to Main Building', operating_hours: '08:00 AM - 08:00 PM' },
  { location_name: 'S.M. Narayanan Building (SMV)', category: 'Academic', description: 'Hosts the School of Electrical Engineering (SELECT) and management programs.', landmark: 'Near TT', operating_hours: '08:00 AM - 08:00 PM' },
  { location_name: 'Periyar Central Library', category: 'Facility', description: 'Spread over a large area, it houses hundreds of thousands of books, journals, research papers, and digital resources.', landmark: 'Opposite to Food Court', operating_hours: '08:00 AM - 12:00 AM' },
  { location_name: 'Anna Auditorium', category: 'Facility', description: 'The main auditorium of the campus, capable of seating thousands, used for large events, conferences, and convocations.', landmark: 'Near Main Building', operating_hours: 'Event based' },
  { location_name: 'Food Court (FC)', category: 'Food', description: 'Multi-cuisine food court catering to thousands of students featuring multiple vendors including Dominos, North Indian, South Indian, and Chinese stalls.', landmark: 'Near Mens Hostel Q Block', operating_hours: '07:30 AM - 11:30 PM' },
  { location_name: 'Outdoor Stadium', category: 'Facility', description: 'Large sports complex including a cricket ground, football field, and athletic tracks.', landmark: 'Near Mens Hostels', operating_hours: '05:30 AM - 09:00 PM' }
];

const LOCAL_OUTLETS = [
  { outlet_name: 'KC Food Court (KC Foods)', category: 'Food Court', location: 'Near Silver Jubilee Tower (SJT)', operating_hours: '09:00 AM - 11:30 PM', specialties: 'Multi-cuisine food outlets, juices, milkshakes, quick snacks, veg & non-veg options' },
  { outlet_name: 'DC Food Court (DC)', category: 'Food Court', location: 'Near Technology Tower (TT)', operating_hours: '07:00 AM - 11:00 PM', specialties: 'South Indian breakfast, North Indian meals, Chinese fast food, pocket-friendly student choices' },
  { outlet_name: 'Main Food Court (FC)', category: 'Food Court', location: 'Near Mens Hostel Q Block', operating_hours: '07:30 AM - 11:30 PM', specialties: 'Domino\'s Pizza, Subway, multi-cuisine dinner stalls, dessert counters' },
  { outlet_name: 'SJT Food Court', category: 'Food Court', location: 'Silver Jubilee Tower (SJT) Basement / Ground Floor', operating_hours: '08:30 AM - 06:00 PM', specialties: 'Quick lunch meals, sandwiches, samosas, tea, coffee, fresh fruit juices' },
  { outlet_name: 'Enzo Cafe', category: 'Cafe', location: 'Near Men\'s Hostel blocks', operating_hours: '09:00 AM - 11:00 PM', specialties: 'Premium milkshakes, Oreo shakes, Belgian waffles, burgers, fries, quick bites' },
  { outlet_name: 'Nescafe Outlets', category: 'Cafe', location: 'All over campus (SJT, TT, MB, Mens & Ladies Hostels)', operating_hours: '08:00 AM - 10:30 PM', specialties: 'Hot and cold coffee, iced tea, Maggi noodles, instant snacks, cookies' },
  { outlet_name: 'All Mart Supermarket', category: 'Supermarket', location: 'Near Ladies Hostel and Outside VIT Main Gate', operating_hours: '08:00 AM - 10:30 PM', specialties: 'Groceries, chips, soft drinks, personal care products, stationery, bed sheets, pillows, basic household goods' },
  { outlet_name: 'Hostel Tuck Shops', category: 'Hostel Shop', location: 'Inside every Men\'s Hostel (MH A-T) and Ladies\' Hostel (LH A-J) block', operating_hours: '04:00 PM - 12:00 AM', specialties: 'Late-night snacks, soft drinks, Maggi, biscuits, water, essential stationery' },
  { outlet_name: 'Domino\'s Pizza', category: 'Quick Bites', location: 'Near Silver Jubilee Tower (SJT)', operating_hours: '11:00 AM - 11:00 PM', specialties: 'Pizzas, garlic bread, pasta, desserts' },
  { outlet_name: 'Subway', category: 'Quick Bites', location: 'Near Men\'s Hostel blocks', operating_hours: '10:00 AM - 11:00 PM', specialties: 'Fresh sandwiches, salads, cookies, customized sub choices' },
  { outlet_name: 'SJT Stationery & Xerox', category: 'Supermarket', location: 'SJT Ground Floor', operating_hours: '08:30 AM - 07:00 PM', specialties: 'Photocopying, printing, records, assignments, textbooks, custom engineering design kits, general stationery' },
  { outlet_name: 'Laundromat Services', category: 'Supermarket', location: 'Near major hostel blocks (MH Q, LH area)', operating_hours: '09:00 AM - 08:00 PM', specialties: 'Washing, drying, ironing services for hostel students' }
];

// Resilient keyword-driven Pre-Retrieval Database Context Extractor
async function getDatabaseContext(messages) {
  if (!messages || messages.length === 0) return '';
  
  // Extract user messages for context analysis
  const lastMessage = messages[messages.length - 1];
  const lastMsgContent = lastMessage?.content || '';
  let msg = lastMsgContent.toLowerCase();

  // Context-Aware Conversational Scan:
  // If the query is short or relative ("her cabin", "his room", "what about him", "sivagami's cabin"),
  // scan backwards in the message history to compile matching keywords!
  if (msg.length < 40 && (msg.includes('his') || msg.includes('her') || msg.includes('him') || msg.includes('she') || msg.includes('he') || msg.includes('cabin') || msg.includes('room') || msg.includes('fees') || msg.includes('fee') || msg.includes('department') || msg.includes('where') || msg.includes('what'))) {
    for (let i = messages.length - 2; i >= 0; i--) {
      const prevMsg = messages[i]?.content || '';
      if (prevMsg) {
        msg += ' ' + prevMsg.toLowerCase();
      }
    }
  }

  let context = '';

  try {
    // 1. Faculty Information Querying
    const matchesFacultyName = LOCAL_FACULTY.some(f => {
      const parts = f.name.toLowerCase().replace(/dr\.|mr\.|ms\./g, '').split(/\s+/).filter(p => p.length > 2);
      return parts.some(p => msg.includes(p));
    });
    if (msg.includes('faculty') || msg.includes('teacher') || msg.includes('professor') || msg.includes('cabin') || msg.includes('department') || msg.includes('email') || msg.includes('research') || msg.includes('dean') || matchesFacultyName) {
      const stopWords = new Set(['what', 'who', 'where', 'is', 'the', 'of', 'in', 'for', 'about', 'tell', 'me', 'please', 'give', 'whose', 'his', 'her', 'email', 'phone', 'contact', 'cabin', 'number', 'room', 'office', 'professor', 'associate', 'assistant', 'dr.', 'dr', 'mr', 'ms', 'mrs']);
      const cleanWords = msg.replace(/[?.!,']/g, '').split(/\s+/).filter(w => w.length > 2 && !stopWords.has(w));
      
      let data = [];
      try {
        let dbQuery = supabase.from('faculty_info').select('*');
        if (cleanWords.length > 0) {
          const orConditions = cleanWords.map(w => `name.ilike.%${w}%,research_interests.ilike.%${w}%,department.ilike.%${w}%`).join(',');
          dbQuery = dbQuery.or(orConditions);
        }
        const { data: dbData } = await dbQuery;
        data = dbData || [];
      } catch (err) {
        console.warn('Database faculty query failed, falling back to local dataset');
      }

      // Self-healing fallback if database tables are empty/unseeded
      if (data.length === 0) {
        if (cleanWords.length > 0) {
          data = LOCAL_FACULTY.filter(f => 
            cleanWords.some(w => 
              f.name.toLowerCase().includes(w) || 
              f.research_interests.toLowerCase().includes(w) ||
              f.department.toLowerCase().includes(w)
            )
          );
        } else {
          data = LOCAL_FACULTY;
        }
      }
        
      if (data && data.length > 0) {
        context += `\n[Factual Faculty Info]:\n${data.map(f => `- Name: ${f.name}\n  Department: ${f.department}\n  Designation: ${f.designation}\n  Cabin Number: ${f.cabin_number}\n  Email: ${f.email}\n  Research: ${f.research_interests}`).join('\n')}\n`;
      }
    }

    // 2. Fee Structure Querying
    if (msg.includes('fee') || msg.includes('fees') || msg.includes('tuition') || msg.includes('cost') || msg.includes('admission') || msg.includes('charge') || msg.includes('payment')) {
      let program = '';
      if (msg.includes('cse') || msg.includes('computer science') || msg.includes('ece') || msg.includes('electronics') || msg.includes('mechanical') || msg.includes('it') || msg.includes('group b')) {
        program = 'Group B';
      } else if (msg.includes('civil') || msg.includes('eee') || msg.includes('chemical') || msg.includes('biotech') || msg.includes('group a')) {
        program = 'Group A';
      }
      
      let data = [];
      try {
        let dbQuery = supabase.from('fee_structure').select('*');
        if (program) {
          dbQuery = dbQuery.ilike('program_name', `%${program}%`);
        }
        const { data: dbData } = await dbQuery;
        data = dbData || [];
      } catch (err) {
        console.warn('Database fees query failed, falling back to local dataset');
      }

      // Self-healing fallback if database tables are empty/unseeded
      if (data.length === 0) {
        const term = program || 'b.tech';
        data = LOCAL_FEES.filter(f => f.program_name.toLowerCase().includes(term.toLowerCase()));
      }

      if (data && data.length > 0) {
        context += `\n[Factual Fee Structure]:\n${data.map(f => `- Program: ${f.program_name}\n  Admission Fee: ₹${f.admission_fee}\n  Category 1 Tuition: ₹${f.tuition_fee_category_1}\n  Category 2 Tuition: ₹${f.tuition_fee_category_2}\n  Category 3 Tuition: ₹${f.tuition_fee_category_3}\n  Caution Deposit: ₹${f.caution_deposit}\n  Academic Year: ${f.academic_year}`).join('\n')}\n`;
      }
    }

    // 3. Hostel Details Querying
    const matchesHostelName = LOCAL_HOSTELS.some(h => {
      const parts = h.block_name.toLowerCase().split(/\s+/).filter(p => p.length > 1 && p !== 'block' && p !== '(mens)' && p !== '(womens)');
      return parts.some(p => msg.includes(p));
    }) || LOCAL_HOSTEL_CONTACTS.some(c => {
      const parts = c.block_name.toLowerCase().split(/\s+/).filter(p => p.length > 1 && p !== 'block');
      return parts.some(p => msg.includes(p)) || msg.includes(c.block_code.toLowerCase());
    }) || LOCAL_HOSTEL_ADMIN_CONTACTS.some(a => {
      const parts = a.officer_name.toLowerCase().replace(/dr\.|mr\.|ms\./g, '').split(/\s+/).filter(p => p.length > 2);
      return parts.some(p => msg.includes(p)) || msg.includes(a.role_name.toLowerCase().split(/\s+/)[0]);
    });
    if (msg.includes('hostel') || msg.includes('hostels') || msg.includes('mess') || msg.includes('room') || msg.includes('accommodation') || msg.includes('ac block') || msg.includes('non-ac') || msg.includes('phone') || msg.includes('number') || msg.includes('contact') || msg.includes('landline') || msg.includes('email') || msg.includes('mail') || msg.includes('director') || msg.includes('chief') || msg.includes('warden') || msg.includes('manager') || msg.includes('staff') || msg.includes('security') || msg.includes('transport') || msg.includes('annex') || matchesHostelName) {
      const stopWords = new Set(['what', 'who', 'where', 'is', 'the', 'of', 'in', 'for', 'about', 'tell', 'me', 'please', 'give', 'whose', 'his', 'her', 'email', 'phone', 'contact', 'landline', 'number', 'room', 'rooms', 'office', 'block', 'blocks', 'hostel', 'hostels', 'details', 'info']);
      const cleanWords = msg.replace(/[?.!,']/g, '').split(/\s+/).filter(w => w.length > 0 && !stopWords.has(w));
      
      let data = [];
      try {
        let dbQuery = supabase.from('hostel_details').select('*');
        
        // Apply gender filter if present
        if (msg.includes('girl') || msg.includes('women') || msg.includes('ladies')) {
          dbQuery = dbQuery.eq('gender', 'Womens');
        } else if (msg.includes('boy') || msg.includes('men') || msg.includes('gent')) {
          dbQuery = dbQuery.eq('gender', 'Mens');
        }

        // Apply clean tokens to name matching, filtering out generic gender words
        const genderWords = new Set(['mens', 'womens', 'men', 'women', 'boys', 'girls', 'boy', 'girl']);
        const searchTokens = cleanWords.filter(w => !genderWords.has(w));

        if (searchTokens.length > 0) {
          const orConditions = searchTokens.map(w => `block_name.ilike.%${w}%`).join(',');
          dbQuery = dbQuery.or(orConditions);
        }
        
        const { data: dbData } = await dbQuery;
        
        // Smart JavaScript filtering to resolve single-letter match collisions (e.g. matching 'c' in "Block")
        if (dbData && dbData.length > 0) {
          data = dbData;
          if (searchTokens.length > 0) {
            data = data.filter(h => {
              const nameLower = h.block_name.toLowerCase();
              return searchTokens.some(token => {
                if (token.length === 1) {
                  const words = nameLower.split(/\s+/);
                  return words.includes(token) || words.some(w => w.startsWith(token));
                }
                return nameLower.includes(token);
              });
            });
          }
        } else {
          data = [];
        }
      } catch (err) {
        console.warn('Database hostel query failed, falling back to local dataset');
      }

      // Self-healing fallback if database tables are empty/unseeded
      if (data.length === 0) {
        let fallbackData = LOCAL_HOSTELS;
        
        // Apply gender filter
        if (msg.includes('girl') || msg.includes('women') || msg.includes('ladies')) {
          fallbackData = fallbackData.filter(h => h.gender === 'Womens');
        } else if (msg.includes('boy') || msg.includes('men') || msg.includes('gent')) {
          fallbackData = fallbackData.filter(h => h.gender === 'Mens');
        }
        
        // Apply token matching
        const genderWords = new Set(['mens', 'womens', 'men', 'women', 'boys', 'girls', 'boy', 'girl']);
        const searchTokens = cleanWords.filter(w => !genderWords.has(w));
        
        if (searchTokens.length > 0) {
          fallbackData = fallbackData.filter(h => 
            searchTokens.some(token => {
              const nameLower = h.block_name.toLowerCase();
              if (token.length === 1) {
                const words = nameLower.split(/\s+/);
                return words.includes(token) || words.some(w => w.startsWith(token));
              }
              return nameLower.includes(token);
            })
          );
        }
        
        data = fallbackData;
      }
      
      if (data && data.length > 0) {
        context += `\n[Factual Hostel Details]:\n${data.map(h => `- Block: ${h.block_name}\n  Gender: ${h.gender}\n  Room Types: ${h.room_types}\n  AC Available: ${h.ac_available ? 'Yes' : 'No'}\n  AC Annual Fee: ${h.annual_fee_ac ? '₹' + h.annual_fee_ac : 'N/A'}\n  Non-AC Annual Fee: ${h.annual_fee_non_ac ? '₹' + h.annual_fee_non_ac : 'N/A'}\n  Mess Fees (Special/Veg/Non-Veg): Special: ₹${h.mess_fee_special}, Veg: ₹${h.mess_fee_veg}, Non-Veg: ₹${h.mess_fee_non_veg}`).join('\n')}\n`;
      }

      // Contact/Landline details
      let contactData = [];
      try {
        let dbQuery = supabase.from('hostel_contact_info').select('*');
        const { data: dbContactData } = await dbQuery;
        contactData = dbContactData || [];
      } catch (err) {
        console.warn('Database hostel contact query failed, falling back to local dataset');
      }

      if (contactData.length === 0) {
        contactData = LOCAL_HOSTEL_CONTACTS;
      }

      // Perform semantic matching on contact data
      let matchedContacts = [];
      if (cleanWords.length > 0) {
        let filteredContacts = contactData;
        if (msg.includes('girl') || msg.includes('women') || msg.includes('ladies')) {
          filteredContacts = filteredContacts.filter(c => c.gender === 'Womens');
        } else if (msg.includes('boy') || msg.includes('men') || msg.includes('gent')) {
          filteredContacts = filteredContacts.filter(c => c.gender === 'Mens');
        }

        const genderWords = new Set(['mens', 'womens', 'men', 'women', 'boys', 'girls', 'boy', 'girl']);
        const searchTokens = cleanWords.filter(w => !genderWords.has(w) && w !== 'block' && w !== 'blocks');

        if (searchTokens.length > 0) {
          matchedContacts = filteredContacts.filter(c => {
            const codeLower = c.block_code.toLowerCase();
            const nameLower = c.block_name.toLowerCase();
            return searchTokens.some(token => {
              if (token.length === 1) {
                const codeWords = codeLower.split(/\s+/);
                const nameWords = nameLower.split(/\s+/);
                return codeWords.includes(token) || nameWords.includes(token) || codeWords.some(w => w.endsWith(token));
              }
              return codeLower.includes(token) || nameLower.includes(token);
            });
          });
        } else {
          matchedContacts = filteredContacts;
        }
      }

      if (matchedContacts.length === 0 && (msg.includes('phone') || msg.includes('number') || msg.includes('contact') || msg.includes('landline') || msg.includes('email') || msg.includes('mail'))) {
        // Only return if we're not asking specifically about admin officers
        if (!msg.includes('director') && !msg.includes('chief') && !msg.includes('warden') && !msg.includes('manager') && !msg.includes('officer')) {
          matchedContacts = contactData;
        }
      }

      // Remove duplicates
      matchedContacts = Array.from(new Set(matchedContacts.map(c => c.block_code)))
        .map(code => matchedContacts.find(c => c.block_code === code));

      if (matchedContacts && matchedContacts.length > 0) {
        context += `\n[Factual Hostel Administration Contact Details]:\n${matchedContacts.map(c => `- Block Code: ${c.block_code}\n  Block Name: ${c.block_name}\n  Gender Category: ${c.gender}\n  Landline Phone Number: ${c.landline_number}\n  Block Email Address: ${c.email}`).join('\n')}\n`;
      }

      // Administrative Officers Directory Lookup
      let adminData = [];
      try {
        let dbQuery = supabase.from('hostel_admin_contacts').select('*');
        const { data: dbAdminData } = await dbQuery;
        adminData = dbAdminData || [];
      } catch (err) {
        console.warn('Database hostel admin query failed, falling back to local dataset');
      }

      if (adminData.length === 0) {
        adminData = LOCAL_HOSTEL_ADMIN_CONTACTS;
      }

      let matchedAdmins = [];
      if (cleanWords.length > 0) {
        matchedAdmins = adminData.filter(a => 
          cleanWords.some(w => 
            a.officer_name.toLowerCase().includes(w) || 
            a.role_name.toLowerCase().includes(w)
          )
        );
      }

      if (matchedAdmins.length === 0 && (msg.includes('director') || msg.includes('chief') || msg.includes('warden') || msg.includes('manager') || msg.includes('admin') || msg.includes('officer'))) {
        matchedAdmins = adminData;
      }

      // Remove duplicates
      matchedAdmins = Array.from(new Set(matchedAdmins.map(a => a.role_name + a.officer_name)))
        .map(key => matchedAdmins.find(a => (a.role_name + a.officer_name) === key));

      if (matchedAdmins && matchedAdmins.length > 0) {
        context += `\n[Factual Hostel Administration Officers Directory]:\n${matchedAdmins.map(a => `- Role/Title: ${a.role_name}\n  Officer Name: ${a.officer_name}\n  Hostel Division: ${a.hostel_type}\n  Email: ${a.email || 'N/A'}\n  Phone/Landline/Mobile: ${a.phone_number || 'N/A'}`).join('\n')}\n`;
      }
    }

    // 4. Academic Calendar Querying
    if (msg.includes('calendar') || msg.includes('cat') || msg.includes('fat') || msg.includes('exam') || msg.includes('exams') || msg.includes('holiday') || msg.includes('holidays') || msg.includes('vacation') || msg.includes('commencement') || msg.includes('fest') || msg.includes('festival') || msg.includes('gravitas') || msg.includes('riviera') || msg.includes('date') || msg.includes('when')) {
      let event = '';
      const events = ['cat', 'fat', 'diwali', 'vacation', 'gravitas', 'riviera', 'commencement'];
      for (const e of events) {
        if (msg.includes(e)) {
          event = e;
          break;
        }
      }
      
      let data = [];
      try {
        let dbQuery = supabase.from('academic_calendar').select('*');
        if (event) {
          dbQuery = dbQuery.or(`event_name.ilike.%${event}%,description.ilike.%${event}%`);
        }
        const { data: dbData } = await dbQuery;
        data = dbData || [];
      } catch (err) {
        console.warn('Database calendar query failed, falling back to local dataset');
      }

      // Self-healing fallback if database tables are empty/unseeded
      if (data.length === 0) {
        if (event) {
          data = LOCAL_CALENDAR.filter(e => e.event_name.toLowerCase().includes(event.toLowerCase()) || e.description.toLowerCase().includes(event.toLowerCase()));
        } else {
          data = LOCAL_CALENDAR;
        }
      }
      
      if (data && data.length > 0) {
        context += `\n[Factual Academic Calendar]:\n${data.map(e => `- Event: ${e.event_name}\n  Start Date: ${e.start_date}\n  End Date: ${e.end_date}\n  Type: ${e.event_type}\n  Semester: ${e.semester}\n  Description: ${e.description}`).join('\n')}\n`;
      }
    }

    // 5. Campus Locations Querying
    if (msg.includes('location') || msg.includes('sjt') || msg.includes('tt') || msg.includes('mb') || msg.includes('smv') || msg.includes('tower') || msg.includes('building') || msg.includes('court') || msg.includes('library') || msg.includes('auditorium') || msg.includes('stadium') || msg.includes('direction') || msg.includes('directions') || msg.includes('where is')) {
      let location = '';
      const locations = ['sjt', 'library', 'food court', 'main building', 'mb', 'silver jubilee', 'technology tower', 'tt', 'smv', 'narayanan', 'auditorium', 'stadium', 'fc'];
      for (const l of locations) {
        if (msg.includes(l)) {
          location = l;
          break;
        }
      }
      
      let data = [];
      try {
        let dbQuery = supabase.from('campus_locations').select('*');
        if (location) {
          const dbSearchTerm = location === 'tt' ? 'Technology Tower' : (location === 'mb' ? 'Main Building' : (location === 'fc' ? 'Food Court' : (location === 'smv' ? 'S.M. Narayanan' : location)));
          dbQuery = dbQuery.or(`location_name.ilike.%${dbSearchTerm}%,description.ilike.%${dbSearchTerm}%`);
        }
        const { data: dbData } = await dbQuery;
        data = dbData || [];
      } catch (err) {
        console.warn('Database locations query failed, falling back to local dataset');
      }

      // Self-healing fallback if database tables are empty/unseeded
      if (data.length === 0) {
        if (location) {
          const term = location === 'tt' ? 'technology tower' : (location === 'mb' ? 'main building' : (location === 'fc' ? 'food court' : (location === 'smv' ? 's.m. narayanan' : location)));
          data = LOCAL_LOCATIONS.filter(l => l.location_name.toLowerCase().includes(term.toLowerCase()) || l.description.toLowerCase().includes(term.toLowerCase()));
        } else {
          data = LOCAL_LOCATIONS;
        }
      }
      
      if (data && data.length > 0) {
        context += `\n[Factual Campus Locations]:\n${data.map(l => `- Location: ${l.location_name}\n  Landmark: ${l.landmark}\n  Operating Hours: ${l.operating_hours}\n  Description: ${l.description}`).join('\n')}\n`;
      }
    }

    // 6. Campus Outlets (Food & Shops) Querying
    const matchesOutletName = LOCAL_OUTLETS.some(o => {
      const parts = o.outlet_name.toLowerCase().replace(/[()]/g, '').split(/\s+/).filter(p => p.length > 2);
      return parts.some(p => msg.includes(p));
    });
    if (msg.includes('shop') || msg.includes('shops') || msg.includes('store') || msg.includes('stores') || msg.includes('food') || msg.includes('outlet') || msg.includes('outlets') || msg.includes('court') || msg.includes('courts') || msg.includes('laundromat') || msg.includes('stationery') || msg.includes('xerox') || msg.includes('print') || msg.includes('laundry') || msg.includes('washing') || msg.includes('eat') || msg.includes('drink') || msg.includes('buy') || msg.includes('maggi') || msg.includes('coffee') || matchesOutletName) {
      const stopWords = new Set(['what', 'who', 'where', 'is', 'the', 'of', 'in', 'for', 'about', 'tell', 'me', 'please', 'give', 'whose', 'his', 'her', 'email', 'phone', 'contact', 'landline', 'number', 'room', 'rooms', 'office', 'block', 'blocks', 'hostel', 'hostels', 'details', 'info', 'shop', 'shops', 'store', 'stores', 'food', 'outlet', 'outlets', 'court', 'courts']);
      const cleanWords = msg.replace(/[?.!,']/g, '').split(/\s+/).filter(w => w.length > 0 && !stopWords.has(w));
      
      let data = [];
      try {
        let dbQuery = supabase.from('campus_outlets').select('*');
        if (cleanWords.length > 0) {
          const orConditions = cleanWords.map(w => `outlet_name.ilike.%${w}%,specialties.ilike.%${w}%,category.ilike.%${w}%`).join(',');
          dbQuery = dbQuery.or(orConditions);
        }
        const { data: dbData } = await dbQuery;
        data = dbData || [];
      } catch (err) {
        console.warn('Database campus outlets query failed, falling back to local dataset');
      }

      // Self-healing fallback if database tables are empty/unseeded
      if (data.length === 0) {
        if (cleanWords.length > 0) {
          data = LOCAL_OUTLETS.filter(o => 
            cleanWords.some(w => 
              o.outlet_name.toLowerCase().includes(w) || 
              o.specialties.toLowerCase().includes(w) || 
              o.category.toLowerCase().includes(w)
            )
          );
        } else {
          data = LOCAL_OUTLETS;
        }
      }
      
      if (data && data.length > 0) {
        context += `\n[Factual Campus Shops & Food Outlets]:\n${data.map(o => `- Outlet Name: ${o.outlet_name}\n  Category: ${o.category}\n  Location: ${o.location}\n  Operating Hours: ${o.operating_hours}\n  Specialties/Items Sold: ${o.specialties}`).join('\n')}\n`;
      }
    }

    // 7. Generic Text Document Chunks Search (PDF uploads)
    if (!context) {
      const cleanMsg = msg.replace(/[?.!,]/g, '').trim();
      const words = cleanMsg.split(/\s+/).filter(w => w.length > 3);
      if (words.length > 0) {
        const searchTerm = words[0];
        const { data } = await supabase
          .from('document_chunks')
          .select('document_name, content')
          .ilike('content', `%${searchTerm}%`)
          .limit(3);
        if (data && data.length > 0) {
          context += `\n[Factual PDF Document Knowledge Base]:\n${data.map(d => `- File: ${d.document_name}\n  Content: ${d.content}`).join('\n')}\n`;
        }
      }
    }
  } catch (error) {
    console.error('Error pre-retrieving context:', error);
  }

  return context;
}

export async function POST(req) {
  try {
    const { messages, chatId } = await req.json();
    const lastMessage = messages[messages.length - 1];
    
    // 1. Save user message to database if chatId is provided
    if (chatId && lastMessage && lastMessage.role === 'user') {
      try {
        await supabase.from('messages').insert([{
          chat_id: chatId,
          role: 'user',
          content: lastMessage.content
        }]);
      } catch (dbError) {
        console.warn('Failed to save user message to database (likely due to RLS fallbacks):', dbError.message);
      }
    }

    console.log('Incoming raw messages from client:', JSON.stringify(messages, null, 2));

    // Retrieve rich, context-aware campus database context based on current & previous messages
    const dbContext = await getDatabaseContext(messages);
    console.log('Pre-retrieved database context:', dbContext ? 'FOUND' : 'NONE');

    const mappedMessages = messages.map((m, index) => {
      let contentText = m.content;
      if (!contentText && m.parts) {
        contentText = m.parts.map(p => p.type === 'text' ? p.text : '').join('');
      }

      // Inject the factual DB/Seed context directly into the final user query for the LLM
      if (index === messages.length - 1 && m.role === 'user' && dbContext) {
        contentText = `${dbContext}\n\n[Instructions]: Answer the user's question directly, clearly, and conversationally based ONLY on the factual details provided above. Do not mention that this context was "injected" or refer to the database formatting, just reply conversationally with the facts. Include specific designations, email, and exact cabin numbers (such as TT 302, SMV 104) clearly in your reply.\n\nUser Question: ${contentText}`;
      }

      return {
        role: m.role,
        content: contentText || ''
      };
    });

    // Clean and robustly combine consecutive messages with matching roles to enforce alternating pattern for Groq
    const combinedMessages = [];
    for (const m of mappedMessages) {
      if (!m.role || !m.content?.trim()) continue; // skip empty or invalid messages
      
      const last = combinedMessages[combinedMessages.length - 1];
      if (last && last.role === m.role) {
        last.content += '\n' + m.content;
      } else {
        combinedMessages.push({
          role: m.role,
          content: m.content
        });
      }
    }

    console.log('Combined alternating messages sent to Groq:', JSON.stringify(combinedMessages, null, 2));

    // 2. Stream the response from Groq using Vercel AI SDK streamText.
    // Relying entirely on pre-retrieval injected context guarantees zero-latency, 100% reliable streams 
    // without empty tool call bubble issues common to third-party endpoints.
    const result = streamText({
      model: groq.chat('openai/gpt-oss-120b'),
      messages: combinedMessages,
      system: 'You are the VIT Smart Assistant, a premium, intelligent AI designed for VIT Vellore students. Provide professional, direct, and conversational responses about faculty members, hostel details, calendar dates, course fees, and buildings using the precise database/seed context retrieved for you. Maintain a helpful and high-end aesthetic in your response language. Make sure to specify the faculty designations, email, and exact cabin numbers (such as SMV 104, TT 302) clearly when asked about a faculty member.',
    });

    const response = result.toUIMessageStreamResponse({
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive',
        'Transfer-Encoding': 'chunked',
        'X-Accel-Buffering': 'no',
      }
    });
    return response;
  } catch (error) {
    console.error('Chat API Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
