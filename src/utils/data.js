// This file contains the data for the UMT website, including the programs offered, faculty members, and admission information. It is used across various components to display relevant information about the university.
export const programs = [
    { id: 'bscs', name: 'BS Computer Science', duration: '4 Years', eligibility: 'Intermediate with 50%', subjects: ['OOP', 'DSA', 'OS'] },
    { id: 'bsds', name: 'BS Data Science', duration: '4 Years', eligibility: 'Intermediate with 50%', subjects: ['Stats', 'ML', 'Python'] },
    { id: 'bsai', name: 'BS Artificial Intelligence', duration: '4 Years', eligibility: 'Intermediate with 50%', subjects: ['AI', 'NN', 'Robotics'] },
    { id: 'bsinf', name: 'BS Informatics', duration: '4 Years', eligibility: 'Intermediate with 50%', subjects: ['Info Systems', 'Data Management', 'Web Dev'] },
    { id: 'bscyber', name: 'BS Cyber Security', duration: '4 Years', eligibility: 'Intermediate with 50%', subjects: ['Network Security', 'Cryptography', 'Ethical Hacking'] },
    { id: 'mscs', name: 'MS Computer Science', duration: '2 Years', eligibility: 'BSCS with 60%', subjects: ['Advanced Algorithms', 'Distributed Systems', 'AI'] },
    { id: 'msai', name: 'MS Artificial Intelligence', duration: '2 Years', eligibility: 'BSAI with 60%', subjects: ['Deep Learning', 'NLP', 'Computer Vision'] },
];

export const faculty = [
    { id: 1, name: 'Dr. Ahmad', designation: 'Professor', expertise: 'Machine Learning', image: '/male-avatar.jpg' },
    { id: 2, name: 'Dr. Sarah', designation: 'Assistant Professor', expertise: 'Cyber Security', image: '/female-avatar.png' },
    { id: 3, name: 'Mr. Ali', designation: 'Associate Professor', expertise: 'Data Science', image: '/male-avatar.jpg' },
    { id: 4, name: 'Dr. Fatima', designation: 'Professor', expertise: 'Artificial Intelligence', image: '/female-avatar.png' },
    { id: 5, name: 'Mr. Hassan', designation: 'Assistant Professor', expertise: 'Software Engineering', image: '/male-avatar.jpg' },
];


export const admissionInfo = {
  criteria: [
    "Minimum 50% marks in Intermediate / A-Levels or equivalent for Undergraduate programs.",
    "Minimum 2.5/4.0 CGPA in previous degree for Graduate programs.",
    "UMT Entrance Test or NTS/HAT score as per department policy."
  ],
  process: [
    "Step 1: Create an account on the UMT Admissions Portal.",
    "Step 2: Fill out the online application form with personal and academic details.",
    "Step 3: Upload required documents (CNIC, Transcripts, Photos).",
    "Step 4: Pay the application fee and submit the form.",
    "Step 5: Appear for the entry test and interview if applicable."
  ],
  importantDates: [
    { event: "Online Applications Start", date: "October 15, 2025" },
    { event: "Last Date to Apply", date: "January 30, 2026" },
    { event: "Entry Test Date", date: "February 05, 2026" },
    { event: "Commencement of Classes", date: "March 01, 2026" }
  ]
};