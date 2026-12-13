import { db } from './db.js';
import { hashPassword } from './utils/auth.js';

export function seedDatabase() {
  const adminCount = db.prepare('SELECT COUNT(*) as count FROM admins').get().count;
  if (adminCount === 0) {
    db.prepare(`
      INSERT INTO admins (username, email, password_hash, name, role)
      VALUES (?, ?, ?, ?, ?)
    `).run(
      'admin',
      'admin@nalandahorizon.edu.in',
      hashPassword('Admin@1234'),
      'Dr. Meenakshi Deshmukh',
      'Super Admin'
    );
  }

  const profileCount = db.prepare('SELECT COUNT(*) as count FROM site_profile').get().count;
  if (profileCount === 0) {
    const stats = [
      { label: 'Years of Excellence', value: '22+', detail: 'Established in 2004' },
      { label: 'Board Pass Record', value: '100%', detail: 'CBSE & Senior Tracks' },
      { label: 'Student-Faculty Ratio', value: '12:1', detail: 'Personalised Mentorship' },
      { label: 'Green Eco Campus', value: '14 Acres', detail: 'Solar-Powered & Wi-Fi' },
    ];

    const admissionsInfo = {
      academic_year: '2027–28',
      process_steps: [
        {
          step: '01',
          title: 'Online Enquiry',
          description: 'Submit the Admission Enquiry Form on our website or visit the Admissions Desk to express interest and receive the digital prospectus.',
        },
        {
          step: '02',
          title: 'Campus Tour & Counselling',
          description: 'Schedule a guided tour of our classrooms, labs, and sports complex while interacting with our Admissions Counsellor.',
        },
        {
          step: '03',
          title: 'Student Interaction / Readiness',
          description: 'An age-appropriate friendly interaction for Pre-Primary & Primary applicants, or baseline readiness assessment for Grades VI–XI.',
        },
        {
          step: '04',
          title: 'Document Verification & Enrolment',
          description: 'Submit verified academic and identity documents within 7 working days of offer confirmation to complete seat reservation.',
        },
      ],
      available_classes: [
        'Nursery',
        'LKG',
        'UKG',
        'Grade I',
        'Grade II',
        'Grade III',
        'Grade IV',
        'Grade V',
        'Grade VI',
        'Grade VII',
        'Grade VIII',
        'Grade IX',
        'Grade XI (Science / Commerce / Humanities)',
      ],
      eligibility: [
        { stage: 'Nursery', criteria: 'Minimum 3 years completed as on 31st March 2027' },
        { stage: 'LKG & UKG', criteria: '4 years (LKG) / 5 years (UKG) completed as on 31st March 2027' },
        { stage: 'Grade I', criteria: '6 years completed as on 31st March 2027 as per NEP 2020 norms' },
        { stage: 'Grades II to IX', criteria: 'Successful completion of the previous grade from a recognised school with Transfer Certificate' },
        { stage: 'Grade XI', criteria: 'Grade X Board examination pass with stream-specific merit cut-offs' },
      ],
      required_documents: [
        'Copy of Municipal Birth Certificate of the student',
        '4 recent passport-size colour photographs of the student & 2 of each parent',
        'Previous 2 years Academic Progress Reports / Marksheets (for Grade II upwards)',
        'Original Transfer Certificate (TC) from the previous school (at the time of admission)',
        'Aadhaar Card / Passport copy of Student & Parents for identity verification',
        'Immunisation / Medical Fitness Record & Blood Group certificate',
      ],
      important_dates: [
        { event: 'Admission Enquiries & Registration Open', date: '15 October 2026' },
        { event: 'Winter Open House & Guided Campus Walk', date: '19 December 2026' },
        { event: 'First Round Student Interactions (Nursery – Grade V)', date: '16 January 2027' },
        { event: 'Entrance Readiness Assessment (Grades VI – IX)', date: '23 January 2027' },
        { event: 'First Merit & Seat Confirmation Deadline', date: '10 February 2027' },
        { event: 'New Academic Session Orientation', date: '05 April 2027' },
      ],
      instructions: [
        'Incomplete enquiry forms or mismatched date-of-birth records may delay scheduling.',
        'Submitting an enquiry form does not automatically confirm admission; seats are allotted strictly on availability and interaction readiness.',
        'Parents seeking transport facility should mention their residential sector in the message field.',
        'For scholarship or sibling concession queries, please speak directly with the Admissions Office during working hours.',
      ],
    };

    db.prepare(`
      INSERT INTO site_profile (
        id, school_name, tagline, short_intro, banner_title, banner_subtitle, banner_image,
        banner_cta_text, about_intro, about_history, vision, mission,
        principal_name, principal_title, principal_photo, principal_message,
        stats_json, admissions_info_json
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'Nalanda Horizon International School',
      'Rooted in Values, Ready for the World',
      'An inclusive, future-ready K–12 institution blending Indian cultural ethos with global inquiry-based learning across a vibrant 14-acre campus.',
      'Where Curiosity Meets Purpose & Character',
      'Admissions Open for Academic Year 2027–28 (Nursery to Grade XII). Empowering learners with NEP-aligned foundational rigour, STEM innovation, and compassionate leadership.',
      '/uploads/seed/hero-campus.jpg',
      'Apply for Admission',
      'Nalanda Horizon International School was founded with a singular belief: every child carries an innate spark of curiosity that flourishes when nurtured in an environment of warmth, rigour, and ethical clarity. Serving learners from Nursery through Grade XII, our school integrates CBSE academic excellence with international project-based pedagogy, arts, and athletics.',
      'Established in 2004 by the Nalanda Educational Trust with just 120 students and 14 dedicated educators, the school has grown over two decades into one of the region’s most respected K–12 institutions. In 2012 we inaugurated our 14-acre solar-powered campus; in 2018 we launched our Centre for Robotics & Environmental Sustainability; and today over 1,850 students and 155 faculty members thrive across modern academic blocks, studios, and sports arenas.',
      'To cultivate lifelong learners who think critically, act empathetically, and lead responsibly in an interconnected and rapidly evolving world.',
      'To deliver joyful, concept-driven education anchored in Indian values and global standards; to foster scientific inquiry, artistic expression, and physical vitality; and to partner closely with families so every learner discovers their unique potential.',
      'Dr. Meenakshi Deshmukh',
      'Principal & Academic Director',
      '/uploads/seed/principal-portrait.jpg',
      'Dear Parents and Students, Education is not merely the mastery of textbooks—it is the art of learning how to question thoughtfully, collaborate generously, and stay resilient in the face of change. At Nalanda Horizon, our classrooms are alive with dialogue, hands-on discovery, and mutual respect. Whether a student is coding an autonomous rover, debating global sustainability, or performing on our auditorium stage, our faculty walks beside them as mentors. We warmly invite you to visit our campus and experience our vibrant learning community firsthand.',
      JSON.stringify(stats),
      JSON.stringify(admissionsInfo)
    );
  }

  const contactCount = db.prepare('SELECT COUNT(*) as count FROM contact_settings').get().count;
  if (contactCount === 0) {
    db.prepare(`
      INSERT INTO contact_settings (
        id, address, phone, alt_phone, email, admissions_email, office_timings,
        google_map_embed_url, facebook_url, instagram_url, youtube_url, linkedin_url, twitter_url
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      '42 Knowledge Park Boulevard, Whitefield Extension, Bengaluru, Karnataka 560066',
      '+91 80 4128 7700',
      '+91 98450 61234',
      'info@nalandahorizon.edu.in',
      'admissions@nalandahorizon.edu.in',
      'Monday – Saturday: 8:30 AM – 4:30 PM (Closed on 2nd Saturdays & Public Holidays)',
      'https://maps.google.com/maps?q=12.9698,77.7500&z=14&output=embed',
      'https://facebook.com/nalandahorizonschool',
      'https://instagram.com/nalandahorizonschool',
      'https://youtube.com/@nalandahorizonschool',
      'https://linkedin.com/school/nalanda-horizon-international',
      'https://x.com/nalandahorizon'
    );
  }

  const academicsCount = db.prepare('SELECT COUNT(*) as count FROM academics').get().count;
  if (academicsCount === 0) {
    const insertAcad = db.prepare(`
      INSERT INTO academics (title, grade_range, curriculum, methodology, description, highlights_json, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const programs = [
      [
        'Foundational Wing (Early Years)',
        'Nursery, LKG, UKG, Grades I & II',
        'NEP 2020 Foundational Stage & Reggio-Inspired Inquiry',
        'Play-based discovery, multi-sensory Montessori tools, storytelling circles, and joyful numeracy.',
        'Our Foundational Wing builds emotional security, phonics fluency, curiosity, and fine-motor confidence through theme-based discovery studios and outdoor nature walks.',
        JSON.stringify(['1:10 Educator-to-Child Ratio', 'No-Bag Joyful Learning Days', 'Phonics & Bilingual Language Immersion', 'Sensory & Creative Art Studios']),
        1,
      ],
      [
        'Preparatory Stage (Primary School)',
        'Grades III to V',
        'CBSE Integrated Competency Curriculum',
        'Experiential projects, hands-on science demonstrations, guided reading workshops, and collaborative math labs.',
        'Students transition from learning-to-read to reading-to-learn, building strong conceptual foundations in Mathematics, Environmental Science, Languages, and Digital Literacy.',
        JSON.stringify(['Project-Based Interdisciplinary Units', 'Weekly Library & Young Authors Club', 'Abacus & Mental Math Lab', 'Structured Sports & Swimming']),
        2,
      ],
      [
        'Middle School (Discovery Years)',
        'Grades VI to VIII',
        'CBSE Academic Framework + STEAM & Design Thinking',
        'Inquiry labs, Socratic seminars, coding & robotics modules, and community service projects.',
        'Middle schoolers deepen analytical reasoning across Physics, Chemistry, Biology, Humanities, Third Language options, and Python/Robotics engineering.',
        JSON.stringify(['Dedicated Robotics & AI Coding Curriculum', 'Model United Nations & Debate Society', 'Olympiad & NTSE Foundation Mentorship', 'Annual Field Expeditions']),
        3,
      ],
      [
        'Senior & Senior Secondary Wing',
        'Grades IX to XII',
        'CBSE Senior Secondary (Science, Commerce & Humanities Streams)',
        'Rigorous board exam readiness, research capstone projects, career counselling, and university placement mentoring.',
        'Equipped with specialised senior laboratories, dedicated competitive exam support, and one-on-one global university guidance for India and abroad.',
        JSON.stringify(['100% Board Result Legacy', 'Science (PCM/PCB), Commerce & Humanities', 'In-House Career & Ivy/IIT Counselling Cell', 'Research & Entrepreneurship Incubator']),
        4,
      ],
    ];

    for (const p of programs) insertAcad.run(...p);
  }

  const facilitiesCount = db.prepare('SELECT COUNT(*) as count FROM facilities').get().count;
  if (facilitiesCount === 0) {
    const insertFac = db.prepare(`
      INSERT INTO facilities (name, category, short_summary, description, image_url, features_json, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const facilities = [
      [
        'Smart Classrooms',
        'Academic Infrastructure',
        'Sunlit acoustic classrooms equipped with 75-inch interactive 4K panels and ergonomic modular seating.',
        'Every classroom at Nalanda Horizon is designed around natural daylight, fresh cross-ventilation, and interactive digital whiteboards that bring 3D simulations, live annotations, and collaborative group work directly to students.',
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
        JSON.stringify(['75" 4K Interactive Touch Panels', 'Ergonomic Flexible Seating', 'Acoustic & Daylit Design', 'High-Speed Campus Wi-Fi']),
        1,
      ],
      [
        'Computer & AI Innovation Lab',
        'Technology & STEM',
        'Modern computing suites with high-performance workstations, 3D printers, and coding sandboxes.',
        'Our dedicated Computer & AI Lab empowers students from Grade I through Grade XII to master computational thinking, Python, web engineering, data visualisation, and CAD 3D printing under specialist mentors.',
        '/uploads/seed/computer-lab.jpg',
        JSON.stringify(['60+ Modern Workstations', '3D Printers & Robotics Kits', 'AI & Python Coding Modules', 'Safe Filtered Learning Network']),
        2,
      ],
      [
        'Integrated Science Laboratories',
        'Academic Infrastructure',
        'Separate Physics, Chemistry, and Biology discovery labs built to international safety standards.',
        'Students learn science by experimenting first-hand. Our glass-walled senior and junior science labs feature digital microscopes, titration stations, optics benches, and automated fume hoods.',
        '/uploads/seed/computer-lab.jpg',
        JSON.stringify(['Dedicated Physics, Chemistry & Bio Labs', 'Digital Microscopes & Sensors', 'Certified Lab Safety Gear', 'Hands-on Practical Assessment']),
        3,
      ],
      [
        'Central Library & Media Hub',
        'Knowledge Resource',
        'Over 24,000 curated volumes, digital journals, quiet study pods, and sunlit storytelling nooks.',
        'The heart of our academic block, our two-tier library inspires lifelong reading with fiction, reference encyclopaedias, competitive prep collections, Kindle e-readers, and collaborative research tables.',
        '/uploads/seed/school-library.jpg',
        JSON.stringify(['24,000+ Print & Digital Titles', 'Quiet Research Pods', 'Early-Years Reading Nook', 'Subscription to Global Journals']),
        4,
      ],
      [
        'Multi-Sport Playground & Athletics Complex',
        'Sports & Wellness',
        'FIFA-standard football turf, 400m synthetic athletics track, basketball courts, and cricket nets.',
        'Physical vitality is integral to our daily timetable. Professional coaches train students in football, athletics, basketball, cricket, badminton, and yoga across expansive green grounds.',
        '/uploads/seed/sports-playground.jpg',
        JSON.stringify(['400m Synthetic Running Track', 'Football & Cricket Grounds', 'Floodlit Basketball Courts', 'Certified NIS Coaches']),
        5,
      ],
      [
        'GPS-Tracked School Transportation',
        'Student Safety',
        'Air-conditioned fleet of safety-certified buses covering 32 city routes with live parent tracking.',
        'Each bus is fitted with dual CCTV cameras, speed governors, GPS parent alert apps, first-aid kits, and a trained female lady attendant ensuring stress-free door-to-door commutes.',
        'https://images.unsplash.com/photo-1580440282860-c5e0baec8db4?auto=format&fit=crop&w=1200&q=80',
        JSON.stringify(['Live GPS Parent App', 'On-Board CCTV & Lady Attendant', '32+ City & Suburb Routes', 'Strict Speed Governance']),
        6,
      ],
      [
        'Performing Arts Auditorium',
        'Arts & Culture',
        '650-seat acoustically engineered auditorium for theatre, classical dance, choir, and convocations.',
        'Our vibrant auditorium hosts Annual Day productions, TEDxYouth talks, inter-school debates, and music recitals with concert-grade acoustics and intelligent stage lighting.',
        '/uploads/seed/achievement-award.jpg',
        JSON.stringify(['650-Seat Tiered Seating', 'Acoustic Wood Panelling', 'Backstage Green Rooms', 'Theatre, Music & Dance Studios']),
        7,
      ],
      [
        'Campus Infirmary & Counselling Wellness Suite',
        'Student Care',
        'Full-time qualified paediatric nurse, doctor-on-call, and dedicated student wellness counsellors.',
        'Student physical and emotional wellbeing comes first. Our 6-bed infirmary maintains digital health records while our qualified school counsellors support social-emotional growth.',
        '/uploads/seed/hero-campus.jpg',
        JSON.stringify(['Full-Time Registered Nurse', 'Annual Preventive Health Checkups', 'Licensed Child Counsellors', '24/7 Campus Security & CCTV']),
        8,
      ],
    ];

    for (const f of facilities) insertFac.run(...f);
  }

  const eventsCount = db.prepare('SELECT COUNT(*) as count FROM events').get().count;
  if (eventsCount === 0) {
    const insertEvent = db.prepare(`
      INSERT INTO events (title, event_date, event_time, location, category, description, image_url, is_featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const events = [
      [
        'Winter Open House & Admissions Walkthrough',
        '2026-12-19',
        '09:30 AM – 01:00 PM',
        'Main Campus Atrium & Academic Wings',
        'Admissions',
        'Prospective families are invited to tour our smart classrooms, laboratories, and sports complex, attend a live Q&A with Principal Dr. Meenakshi Deshmukh, and meet faculty department heads.',
        '/uploads/seed/hero-campus.jpg',
        1,
      ],
      [
        'Annual Science, Robotics & Sustainability Expo 2027',
        '2027-01-24',
        '10:00 AM – 03:30 PM',
        'Innovation Block & Central Courtyard',
        'Academics & STEM',
        'Over 140 student-built prototypes spanning solar desalination, autonomous classroom bots, and AI healthcare tools will be showcased to parents and visiting scientists.',
        '/uploads/seed/computer-lab.jpg',
        1,
      ],
      [
        'Inter-House Annual Athletic Meet',
        '2027-02-14',
        '08:00 AM – 04:00 PM',
        'Nalanda Sports Complex',
        'Sports',
        'A full day of track-and-field finals, march-past parades, relay championships, and celebratory house awards cheering student sportsmanship and fitness.',
        '/uploads/seed/sports-playground.jpg',
        1,
      ],
      [
        'Annual Cultural Fiesta: "Udaan 2026"',
        '2026-11-18',
        '05:30 PM – 08:30 PM',
        'Tagore Performing Arts Auditorium',
        'Cultural',
        'Over 400 students took the stage for classical fusion dance, orchestral ensemble, and an original drama celebrating India’s scientific and literary heritage.',
        '/uploads/seed/achievement-award.jpg',
        1,
      ],
      [
        'National Book Week & Young Authors Conclave',
        '2026-10-12',
        '09:00 AM – 02:00 PM',
        'Central Library & Reading Commons',
        'Literary',
        'Students engaged in author workshops, poetry slams, book cover design challenges, and a campus-wide reading marathon.',
        '/uploads/seed/school-library.jpg',
        0,
      ],
      [
        'ISRO Space Museum Educational Excursion',
        '2026-09-08',
        '08:00 AM – 03:30 PM',
        'Bengaluru Aerospace & Space Centre',
        'Educational Trip',
        'Grades VII and VIII explored satellite propulsion models, orbital mechanics workshops, and interacted with retired aerospace engineers.',
        '/uploads/seed/computer-lab.jpg',
        0,
      ],
    ];

    for (const e of events) insertEvent.run(...e);
  }

  const albumCount = db.prepare('SELECT COUNT(*) as count FROM gallery_albums').get().count;
  if (albumCount === 0) {
    const insertAlbum = db.prepare(`
      INSERT INTO gallery_albums (name, slug, description, cover_image, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `);
    const insertImage = db.prepare(`
      INSERT INTO gallery_images (album_id, title, caption, image_url)
      VALUES (?, ?, ?, ?)
    `);

    const albums = [
      {
        name: 'School Campus',
        slug: 'school-campus',
        description: 'Sunlit architectural wings, green lawns, and serene learning corridors across our 14-acre campus.',
        cover: '/uploads/seed/hero-campus.jpg',
        images: [
          ['Main Academic Block', 'Morning arrival across our brick-and-glass main courtyard.', '/uploads/seed/hero-campus.jpg'],
          ['Campus Bus Bay & Green Drive', 'Safe tree-lined morning transport arrival zone.', 'https://images.unsplash.com/photo-1580440282860-c5e0baec8db4?auto=format&fit=crop&w=1200&q=80'],
          ['Central Knowledge Library', 'Two-tier sunlit reading atrium overlooking campus gardens.', '/uploads/seed/school-library.jpg'],
        ],
      },
      {
        name: 'Annual Function',
        slug: 'annual-function',
        description: 'Vibrant theatrical, musical, and classical dance performances from Udaan Annual Day.',
        cover: '/uploads/seed/achievement-award.jpg',
        images: [
          ['Udaan Grand Finale', 'Students performing and celebrating on annual honours day.', '/uploads/seed/achievement-award.jpg'],
          ['Honours & Felicitation', 'Meritorious students receiving annual excellence trophies.', '/uploads/seed/achievement-award.jpg'],
        ],
      },
      {
        name: 'Sports',
        slug: 'sports',
        description: 'Energy, teamwork, and sportsmanship across our synthetic track, football pitch, and courts.',
        cover: '/uploads/seed/sports-playground.jpg',
        images: [
          ['Morning Track & Football Practice', 'Students training on our FIFA-grade turf and 400m athletics track.', '/uploads/seed/sports-playground.jpg'],
          ['Championship Medalists', 'Inter-school sports champions celebrating with faculty mentors.', '/uploads/seed/achievement-award.jpg'],
        ],
      },
      {
        name: 'Cultural Activities',
        slug: 'cultural-activities',
        description: 'Music, classical arts, theatre workshops, and heritage showcases throughout the year.',
        cover: '/uploads/seed/school-library.jpg',
        images: [
          ['Classical & Folk Arts Showcase', 'Celebrating regional diversity through literature, music and dance.', '/uploads/seed/achievement-award.jpg'],
          ['Literary & Storytelling Hour', 'Students presenting dramatic readings in the central commons.', '/uploads/seed/school-library.jpg'],
        ],
      },
      {
        name: 'Educational Trips',
        slug: 'educational-trips',
        description: 'Experiential outdoor field excursions to museums, science centres, and ecological reserves.',
        cover: 'https://images.unsplash.com/photo-1580440282860-c5e0baec8db4?auto=format&fit=crop&w=1200&q=80',
        images: [
          ['Field Expedition Departure', 'Students boarding our GPS-tracked fleet for the Science Museum trip.', 'https://images.unsplash.com/photo-1580440282860-c5e0baec8db4?auto=format&fit=crop&w=1200&q=80'],
          ['Hands-On Astronomy & Lab Workshop', 'Exploring applied physics and space models during STEM tour.', '/uploads/seed/computer-lab.jpg'],
        ],
      },
      {
        name: 'Celebrations',
        slug: 'celebrations',
        description: 'Independence Day, Teachers Day, Diwali Harmony Fest, and Founder’s Day moments.',
        cover: '/uploads/seed/achievement-award.jpg',
        images: [
          ['Founder’s Day Honours', 'Celebrating student achievers and educators on Founder’s Day.', '/uploads/seed/achievement-award.jpg'],
          ['Cultural Harmony Evening', 'Campus community gathered for festive annual celebrations.', '/uploads/seed/hero-campus.jpg'],
        ],
      },
      {
        name: 'Classroom Activities',
        slug: 'classroom-activities',
        description: 'Interactive smart board lessons, group discussions, coding labs, and science experiments.',
        cover: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
        images: [
          ['Interactive Smart Class Session', 'Collaborative inquiry using 4K interactive displays.', 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80'],
          ['Science & Discovery Practicals', 'Senior school students conducting inquiry and microscopy labs.', '/uploads/seed/computer-lab.jpg'],
          ['AI & Robotics Coding Workshop', 'Middle schoolers designing 3D models and Python programs.', '/uploads/seed/computer-lab.jpg'],
        ],
      },
      {
        name: 'Other School Events',
        slug: 'other-school-events',
        description: 'Parent orientations, community drives, eco-club plantations, and alumni mentorship days.',
        cover: '/uploads/seed/hero-campus.jpg',
        images: [
          ['Green Campus Initiative', 'Students and faculty across our eco-friendly green walkways.', '/uploads/seed/hero-campus.jpg'],
          ['Reading Marathon Week', 'Community book exchange and peer reading sessions.', '/uploads/seed/school-library.jpg'],
        ],
      },
    ];

    albums.forEach((album, idx) => {
      const info = insertAlbum.run(album.name, album.slug, album.description, album.cover, idx + 1);
      const albumId = info.lastInsertRowid;
      for (const img of album.images) {
        insertImage.run(albumId, img[0], img[1], img[2]);
      }
    });
  }

  const achCount = db.prepare('SELECT COUNT(*) as count FROM achievements').get().count;
  if (achCount === 0) {
    const insertAch = db.prepare(`
      INSERT INTO achievements (title, category, student_name, student_class, year, description, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const achievements = [
      [
        'National Science Olympiad Gold Medallist & Top 1% All-India Rank',
        'Academic Achievements',
        'Aarav Kulkarni & Diya Nair',
        'Grade X-A',
        '2026',
        'Secured Gold Medals and Zonal Rank 1 & 3 in the SOF National Science & Mathematics Olympiads competing against 45,000+ students nationwide.',
        '/uploads/seed/achievement-award.jpg',
      ],
      [
        '100% Distinction Record in CBSE Grade XII & X Board Exams',
        'School Awards',
        'Class of 2026 Cohort',
        'Grades X & XII',
        '2026',
        'Every student in the graduating batch passed with First Division, with 68% securing 90%+ aggregate across Science, Commerce, and Humanities.',
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
      ],
      [
        'South Zone Inter-School Robotics & AI Innovation Winners',
        'Competition Winners',
        'Rohan Verma, Ananya Rao & Kabir Shah',
        'Grade IX-B',
        '2026',
        'Won First Place for designing an automated smart-irrigation and soil-moisture rover at the South India Youth STEAM Conclave.',
        '/uploads/seed/computer-lab.jpg',
      ],
      [
        'State Sub-Junior Football & 4x100m Relay Champions',
        'Sports Achievements',
        'Nalanda Horizon Under-16 Squad',
        'Grades VIII – X',
        '2025',
        'Clinched the Karnataka Inter-School Football Championship Trophy and broke the meet record in the 4x100m boys & girls relay events.',
        '/uploads/seed/sports-playground.jpg',
      ],
      [
        'Green Campus Excellence Award by Indian Green Building Council',
        'School Awards',
        'Nalanda Eco-Council',
        'Whole School',
        '2025',
        'Honoured with Platinum Green School Certification for 100% rainwater harvesting, rooftop solar power, and zero-plastic campus initiatives.',
        '/uploads/seed/hero-campus.jpg',
      ],
      [
        'National Classical Ensemble & Youth Theatre Best Production',
        'Student Achievements',
        'Meera Iyer & Performing Arts Troupe',
        'Grades VII – XI',
        '2026',
        'Awarded Best Choreography and Ensemble Storytelling at the All-India Inter-School Cultural Utsav in New Delhi.',
        '/uploads/seed/achievement-award.jpg',
      ],
    ];

    for (const a of achievements) insertAch.run(...a);
  }

  const admCount = db.prepare('SELECT COUNT(*) as count FROM admission_enquiries').get().count;
  if (admCount === 0) {
    const insertAdm = db.prepare(`
      INSERT INTO admission_enquiries (reference_code, parent_name, student_name, dob, applying_class, mobile, email, message, status, admin_notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertAdm.run(
      'NHIS-2027-1001',
      'Rajeshwari Menon',
      'Siddharth Menon',
      '2020-07-14',
      'Grade I',
      '+91 98451 22334',
      'rajeshwari.menon@example.com',
      'Looking forward to booking a Saturday campus tour and learning about the Whitefield bus route.',
      'Campus Visit Scheduled',
      'Scheduled for Saturday 10:30 AM with Admissions Counsellor.'
    );
    insertAdm.run(
      'NHIS-2027-1002',
      'Vikramaditya Joshi',
      'Tara Joshi',
      '2014-03-22',
      'Grade VII',
      '+91 99001 44556',
      'vikram.joshi@example.com',
      'Relocating from Pune in March 2027. Interested in CBSE + Robotics electives.',
      'New',
      ''
    );
  }

  const conCount = db.prepare('SELECT COUNT(*) as count FROM contact_enquiries').get().count;
  if (conCount === 0) {
    db.prepare(`
      INSERT INTO contact_enquiries (name, email, phone, subject, message, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'Sneha Subramanian',
      'sneha.sub@example.com',
      '+91 97400 88990',
      'Query regarding Sports Scholarship & Timing',
      'Hello, could you please share details about morning athletics training hours for Grade VIII transfer students?',
      'Unread'
    );
  }
}
