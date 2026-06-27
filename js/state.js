// --- CENTRAL PERSISTENT STATE MANAGER ---
(function() {
  const STORAGE_KEY = 'AAKA_FEDERATION_STATE';

  // Default Initial Data Setup
  const defaultState = {
    athletes: [
      {
        id: 'AAKA-ATH-001',
        name: 'Rajesh Borah',
        email: 'rajesh.borah@aaka.org',
        phone: '+91 98640 12345',
        district: 'Kamrup Metro',
        club: 'Guwahati Karate Academy',
        belt: 'Black Belt 2nd Dan',
        gender: 'Male',
        dob: '1998-05-14',
        status: 'Active',
        rankPoints: 2450,
        photo: '🥋',
        beltHistory: [
          { belt: 'White Belt', date: '2012-04-10' },
          { belt: 'Green Belt', date: '2014-08-15' },
          { belt: 'Brown Belt', date: '2017-12-20' },
          { belt: 'Black Belt 1st Dan', date: '2020-11-05' },
          { belt: 'Black Belt 2nd Dan', date: '2024-02-18' }
        ],
        achievements: [
          { title: 'Gold Medalist - Kumite Senior Male -67kg', event: '41st Assam State Championship', year: 2025 },
          { title: 'Silver Medalist - Kumite Senior Male -67kg', event: 'KIO All India National Championship', year: 2025 }
        ]
      },
      {
        id: 'AAKA-ATH-002',
        name: 'Ankita Baruah',
        email: 'ankita.baruah@aaka.org',
        phone: '+91 88760 54321',
        district: 'Jorhat',
        club: 'Jorhat Martial Arts Club',
        belt: 'Black Belt 1st Dan',
        gender: 'Female',
        dob: '2001-08-22',
        status: 'Active',
        rankPoints: 2120,
        photo: '🥋',
        beltHistory: [
          { belt: 'White Belt', date: '2015-02-05' },
          { belt: 'Yellow Belt', date: '2016-09-12' },
          { belt: 'Purple Belt', date: '2019-05-30' },
          { belt: 'Black Belt 1st Dan', date: '2023-09-15' }
        ],
        achievements: [
          { title: 'Gold Medalist - Kata Senior Female', event: '41st Assam State Championship', year: 2025 },
          { title: 'Bronze Medalist - Kata Senior Female', event: 'WKF South Asian Karate Championship', year: 2024 }
        ]
      },
      {
        id: 'AAKA-ATH-003',
        name: 'Prabin Gogoi',
        email: 'prabin.gogoi@aaka.org',
        phone: '+91 70020 98765',
        district: 'Dibrugarh',
        club: 'Dibrugarh Karate Sangha',
        belt: 'Brown Belt',
        gender: 'Male',
        dob: '2004-12-05',
        status: 'Active',
        rankPoints: 1340,
        photo: '🥋',
        beltHistory: [
          { belt: 'White Belt', date: '2018-05-10' },
          { belt: 'Blue Belt', date: '2021-02-18' },
          { belt: 'Brown Belt', date: '2024-05-12' }
        ],
        achievements: [
          { title: 'Gold Medalist - Kumite Junior Male -61kg', event: '41st Assam State Championship', year: 2025 }
        ]
      },
      {
        id: 'AAKA-ATH-004',
        name: 'Riya Saikia',
        email: 'riya.saikia@aaka.org',
        phone: '+91 94350 45678',
        district: 'Sonitpur',
        club: 'Tezpur Karate Club',
        belt: 'Brown Belt',
        gender: 'Female',
        dob: '2003-03-19',
        status: 'Active',
        rankPoints: 1210,
        photo: '🥋',
        beltHistory: [
          { belt: 'White Belt', date: '2017-06-15' },
          { belt: 'Green Belt', date: '2020-01-20' },
          { belt: 'Brown Belt', date: '2023-07-10' }
        ],
        achievements: [
          { title: 'Silver Medalist - Kata Senior Female', event: '41st Assam State Championship', year: 2025 }
        ]
      },
      {
        id: 'AAKA-ATH-005',
        name: 'Jitu Moni Das',
        email: 'jitumoni.das@gmail.com',
        phone: '+91 78960 99887',
        district: 'Kamrup Metro',
        club: 'Guwahati Karate Academy',
        belt: 'Black Belt 3rd Dan',
        gender: 'Male',
        dob: '1995-10-10',
        status: 'Active',
        rankPoints: 3100,
        photo: '🥋',
        beltHistory: [
          { belt: 'White Belt', date: '2008-01-05' },
          { belt: 'Black Belt 1st Dan', date: '2015-08-12' },
          { belt: 'Black Belt 2nd Dan', date: '2019-12-05' },
          { belt: 'Black Belt 3rd Dan', date: '2023-12-25' }
        ],
        achievements: [
          { title: 'Gold Medalist - Kumite Male -75kg', event: '41st Assam State Championship', year: 2025 },
          { title: 'Gold Medalist - Kumite Male -75kg', event: 'KIO All India National Championship', year: 2024 }
        ]
      },
      {
        id: 'AAKA-ATH-006',
        name: 'Mousumi Handique',
        email: 'mousumi.h@gmail.com',
        phone: '+91 84860 11223',
        district: 'Sivasagar',
        club: 'Sivasagar Karate Center',
        belt: 'Brown Belt',
        gender: 'Female',
        dob: '2005-04-30',
        status: 'Pending',
        rankPoints: 0,
        photo: '🥋',
        beltHistory: [
          { belt: 'White Belt', date: '2021-03-12' },
          { belt: 'Brown Belt', date: '2025-05-18' }
        ],
        achievements: []
      }
    ],
    coaches: [
      {
        id: 'AAKA-COA-201',
        name: 'Sensei Biren Sarma',
        email: 'biren.sarma@aaka.org',
        phone: '+91 98640 98765',
        district: 'Kamrup Metro',
        club: 'Guwahati Karate Academy',
        license: 'WKF Certified Coach / State Chief Coach',
        status: 'Active',
        renewDate: '2027-12-31',
        qualification: 'Black Belt 6th Dan',
        assignments: 'State Camp Chief Coach 2026'
      },
      {
        id: 'AAKA-COA-202',
        name: 'Sensei Nabajyoti Deka',
        email: 'nabajyoti.deka@aaka.org',
        phone: '+91 88760 12345',
        district: 'Jorhat',
        club: 'Jorhat Martial Arts Club',
        license: 'National Certified Coach',
        status: 'Active',
        renewDate: '2026-12-31',
        qualification: 'Black Belt 5th Dan',
        assignments: 'Jorhat District Coordinator'
      },
      {
        id: 'AAKA-COA-203',
        name: 'Sensei Munin Saikia',
        email: 'munin.saikia@aaka.org',
        phone: '+91 70020 11223',
        district: 'Dibrugarh',
        club: 'Dibrugarh Karate Sangha',
        license: 'State Level Coach',
        status: 'Active',
        renewDate: '2026-06-30',
        qualification: 'Black Belt 4th Dan',
        assignments: 'Summer Coaching Camp Coach'
      }
    ],
    referees: [
      {
        id: 'AAKA-REF-301',
        name: 'Ranjit Bhuyan',
        email: 'ranjit.bhuyan@aaka.org',
        phone: '+91 94350 11223',
        district: 'Dibrugarh',
        license: 'WKF Referee A',
        status: 'Active',
        renewDate: '2027-12-31',
        assignments: ['Chief Referee - 41st Assam State Championship', 'Judge - KIO Nationals 2025']
      },
      {
        id: 'AAKA-REF-302',
        name: 'Dinesh Kalita',
        email: 'dinesh.kalita@aaka.org',
        phone: '+91 98642 33445',
        district: 'Kamrup Metro',
        license: 'National Referee A',
        status: 'Active',
        renewDate: '2026-12-31',
        assignments: ['Match Referee - 41st Assam State Championship']
      },
      {
        id: 'AAKA-REF-303',
        name: 'Swapnali Bora',
        email: 'swapnali.bora@aaka.org',
        phone: '+91 88765 66778',
        district: 'Jorhat',
        license: 'State Judge B',
        status: 'Active',
        renewDate: '2026-03-31',
        assignments: ['Judge - 41st Assam State Championship']
      }
    ],
    clubs: [
      {
        id: 'AAKA-CLU-401',
        name: 'Guwahati Karate Academy',
        district: 'Kamrup Metro',
        chiefInstructor: 'Sensei Biren Sarma',
        athletesCount: 45,
        coachesCount: 3,
        status: 'Verified',
        contact: 'Guwahati, RG Baruah Road, Near Nehru Stadium',
        email: 'guwahati.karate@gmail.com'
      },
      {
        id: 'AAKA-CLU-402',
        name: 'Jorhat Martial Arts Club',
        district: 'Jorhat',
        chiefInstructor: 'Sensei Nabajyoti Deka',
        athletesCount: 32,
        coachesCount: 2,
        status: 'Verified',
        contact: 'Jorhat Gymkhana Road',
        email: 'jorhatmartialarts@gmail.com'
      },
      {
        id: 'AAKA-CLU-403',
        name: 'Dibrugarh Karate Sangha',
        district: 'Dibrugarh',
        chiefInstructor: 'Sensei Munin Saikia',
        athletesCount: 28,
        coachesCount: 1,
        status: 'Verified',
        contact: 'Dibrugarh Town Hall Complex',
        email: 'dibrugarhkaratesangha@gmail.com'
      },
      {
        id: 'AAKA-CLU-404',
        name: 'Tezpur Karate Club',
        district: 'Sonitpur',
        chiefInstructor: 'Sensei Amit Pathak',
        athletesCount: 22,
        coachesCount: 1,
        status: 'Verified',
        contact: 'Tezpur Court Field Ground',
        email: 'tezpurkarate@gmail.com'
      }
    ],
    districts: [
      { name: 'Kamrup Metro', president: 'Dr. Vijay Kr. Gupta, MLA', secretary: 'Adarsh Choudhury\nExecutive Member, Assam Olympic Association', clubsCount: 12, athletesCount: 140 },
      { name: 'Jorhat', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 6, athletesCount: 68 },
      { name: 'Dibrugarh', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 5, athletesCount: 54 },
      { name: 'Sonitpur', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 4, athletesCount: 45 },
      { name: 'Cachar', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 3, athletesCount: 32 },
      { name: 'Sivasagar', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 3, athletesCount: 38 },
      { name: 'Baksa', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Barpeta', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Biswanath', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Bongaigaon', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Charaideo', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Chirang', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Darrang', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Dhemaji', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Dhubri', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Dima Hasao', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Goalpara', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Golaghat', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Hailakandi', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Hojai', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Kamrup Rural', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Karbi Anglong', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Karimganj', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Kokrajhar', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Lakhimpur', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Majuli', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Morigaon', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Nagaon', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Nalbari', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'South Salmara-Mankachar', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Tinsukia', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Udalguri', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'West Karbi Anglong', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Bajali', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 },
      { name: 'Tamulpur', president: 'AAKA Nominee', secretary: 'AAKA Nominee', clubsCount: 0, athletesCount: 0 }
    ],
    tournaments: [
      {
        id: 'AAKA-TRN-501',
        title: '42nd Assam State Karate Championship',
        date: '2026-08-15',
        location: 'Nehru Stadium, Guwahati',
        status: 'Upcoming',
        categories: ['Senior Kata Male', 'Senior Kumite Male -67kg', 'Senior Kata Female'],
        description: 'The premier annual state karate tournament of Assam, qualifying athletes for the KIO National Championships.'
      },
      {
        id: 'AAKA-TRN-502',
        title: 'Guwahati Open Karate Cup 2026',
        date: '2026-06-26', // Today (Simulating Live!)
        location: 'Kanaklata Indoor Stadium, Guwahati',
        status: 'Live',
        categories: ['Senior Kumite Male -67kg'],
        description: 'An open invitation grand prix tournament featuring top state contenders in combat divisions.',
        // Dynamic matches representing a bracket of 4 competitors
        bracket: {
          roundName: 'Semi-Finals',
          matches: [
            {
              matchId: 1,
              competitor1: { name: 'Rajesh Borah', club: 'Guwahati', score: '3', winner: true },
              competitor2: { name: 'Prabin Gogoi', club: 'Dibrugarh', score: '1', winner: false },
              status: 'Completed'
            },
            {
              matchId: 2,
              competitor1: { name: 'Jitu Moni Das', club: 'Guwahati', score: '0', winner: false },
              competitor2: { name: 'Rahul Chutia', club: 'Sivasagar', score: '0', winner: false },
              status: 'Live', // Underway
              scoresLog: [
                { time: '0:45', event: 'Yuko (1 Point)', player: 2 }
              ]
            }
          ],
          finals: {
            matchId: 3,
            competitor1: { name: 'Rajesh Borah', club: 'Guwahati', score: '', winner: false },
            competitor2: { name: 'Pending Match 2', club: '', score: '', winner: false },
            status: 'Upcoming'
          }
        }
      },
      {
        id: 'AAKA-TRN-503',
        title: '41st Assam State Karate Championship',
        date: '2025-07-20',
        location: 'Jorhat Indoor Stadium, Jorhat',
        status: 'Past',
        categories: ['Senior Kata Male', 'Senior Kumite Male -67kg', 'Senior Kata Female'],
        description: 'The previous edition of the state championship concluded successfully with Kamrup Metro lifting the overall team trophy.',
        results: [
          { category: 'Senior Kumite Male -67kg', gold: 'Rajesh Borah (Kamrup M)', silver: 'Kalyan Baruah (Jorhat)', bronze: 'Prabin Gogoi (Dibrugarh)' },
          { category: 'Senior Kata Female', gold: 'Ankita Baruah (Jorhat)', silver: 'Riya Saikia (Sonitpur)', bronze: 'Mimi Sonowal (Lakhimpur)' }
        ]
      }
    ],
    news: [
      {
        id: 'NEWS-001',
        title: 'State Selection Trials Announced for WKF Sub-Junior Nationals',
        date: '2026-06-25',
        category: 'Notifications',
        summary: 'All district associations are requested to submit lists of qualified athletes born between 2012 and 2014 for selection trials at Guwahati.',
        content: 'AAKA will host selection trials on July 10, 2026, at the Nehru Stadium multipurpose hall. Athletes must produce official municipal birth certificates and state registration cards. Entry forms must be verified by District Secretaries.'
      },
      {
        id: 'NEWS-002',
        title: 'WKF Karate Rules Seminar 2026 in Jorhat',
        date: '2026-06-18',
        category: 'Circulars',
        summary: 'A mandatory referee, judge, and coach accreditation seminar will be held in Jorhat under the supervision of national instructors.',
        content: 'In accordance with WKF standard instructions, AAKA Technical Committee announces the referee clinic from July 18 to July 20, 2026. Licensing examination for Judge B and State Coach will be conducted.'
      },
      {
        id: 'NEWS-003',
        title: 'Government Sports Department Allocates Equipment Grants to AAKA',
        date: '2026-06-10',
        category: 'Announcements',
        summary: 'Assam Sports Department approves funds for 10 WKF-approved tatami mat sets to be distributed among districts.',
        content: 'Under the State Sports Promotion Scheme, the Commissioner of Sports has approved a material grant supporting AAKA. Mats will be distributed to Jorhat, Dibrugarh, Silchar, Kokrajhar, and Tezpur regional training facilities.'
      }
    ],
    beltExams: [
      {
        id: 'EXAM-601',
        belt: 'Black Belt 1st - 3rd Dan Examination',
        date: '2026-09-05',
        location: 'AAKA Headquarters, Guwahati',
        examiners: 'Sensei Biren Sarma (6th Dan), Sensei Nabajyoti Deka (5th Dan)',
        syllabus: 'Kata (Kanku Dai, Jion), Kumite Sparring, Kihon Combinations, Oral Rules Interview',
        status: 'Open for Registration'
      },
      {
        id: 'EXAM-602',
        belt: 'District Brown & Purple Belt Examination',
        date: '2026-07-20',
        location: 'Jorhat Dojo Center',
        examiners: 'Sensei Nabajyoti Deka (5th Dan)',
        syllabus: 'Kata (Heian Godan, Tekki Shodan), Jiyu Ippon Kumite, Kihon',
        status: 'Open for Registration'
      }
    ],
    certificates: [
      { id: 'AAKA-CERT-101', holderName: 'Rajesh Borah', type: 'Black Belt 2nd Dan', number: 'BB-2601-09', date: '2024-02-18', issueBy: 'AAKA Technical Board', status: 'Verified' },
      { id: 'AAKA-CERT-102', holderName: 'Ankita Baruah', type: 'Black Belt 1st Dan', number: 'BB-2305-18', date: '2023-09-15', issueBy: 'AAKA Technical Board', status: 'Verified' },
      { id: 'AAKA-CERT-201', holderName: 'Sensei Biren Sarma', type: 'Official Coach License', number: 'CL-2401-01', date: '2024-01-01', issueBy: 'AAKA Technical Committee', status: 'Verified' },
      { id: 'AAKA-CERT-301', holderName: 'Ranjit Bhuyan', type: 'Official Referee License', number: 'RL-2402-04', date: '2024-02-01', issueBy: 'AAKA Referee Commission', status: 'Verified' }
    ],
    finance: [
      { id: 'TXN-701', payer: 'Rajesh Borah', type: 'Membership Renewal', amount: 500, date: '2026-01-10', method: 'UPI', status: 'Success' },
      { id: 'TXN-702', payer: 'Guwahati Karate Academy', type: 'Club Affiliation', amount: 2500, date: '2026-01-15', method: 'Net Banking', status: 'Success' },
      { id: 'TXN-703', payer: 'Ankita Baruah', type: 'Tournament Fee', amount: 1000, date: '2026-06-20', method: 'UPI', status: 'Success' }
    ],
    inquiries: [
      { id: 'INQ-001', name: 'Rajesh Borah', email: 'rajesh.borah@gmail.com', subject: 'Dan Grading Inquiry', message: 'Hello, I wanted to inquire about the upcoming Black Belt 3rd Dan examination schedule. When will it be held?', date: '2026-06-26' }
    ],
    currentUser: null
  };

  // State Management Class
  class StateManager {
    constructor() {
      this.state = this.loadState();
      // Force update default districts database records
      this.state.districts = defaultState.districts;
      // Ensure inquiries array is initialized
      if (!this.state.inquiries) {
        this.state.inquiries = defaultState.inquiries || [];
      }
      // Ensure admissions array is initialized
      if (!this.state.admissions) {
        this.state.admissions = [];
      }
      // Ensure reviews array is initialized
      if (!this.state.reviews) {
        this.state.reviews = [
          { id: 'REV-001', athleteId: 'AAKA-ATH-001', athleteName: 'Rajesh Borah', clubId: 'AAKA-CLU-401', clubName: 'Guwahati Karate Academy', rating: 5, comment: 'Excellent instructors and WKF level training mats!', date: '2026-06-25' }
        ];
      }
      this.saveState();
    }

    loadState() {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          return JSON.parse(stored);
        }
      } catch (e) {
        console.error('Failed to parse localStorage state:', e);
      }
      // Initialize with defaults if empty
      this.saveState(defaultState);
      return defaultState;
    }

    saveState(stateToSave = this.state) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
        // Broadcast custom storage event to update other open files instantly
        window.dispatchEvent(new CustomEvent('aakaStateChanged'));
      } catch (e) {
        console.error('Failed to write to localStorage:', e);
      }
    }

    getData(key) {
      return this.state[key];
    }

    setData(key, value) {
      this.state[key] = value;
      this.saveState();
    }

    // Login Helpers
    getCurrentUser() {
      return this.state.currentUser;
    }

    login(role, customData = {}) {
      this.state.currentUser = { role, ...customData };
      this.saveState();
      return true;
    }

    logout() {
      this.state.currentUser = null;
      this.saveState();
      return true;
    }

    // Athlete Helpers
    addAthlete(athleteData) {
      const id = `AAKA-ATH-${String(this.state.athletes.length + 1).padStart(3, '0')}`;
      const newAthlete = {
        id,
        status: 'Pending',
        rankPoints: 0,
        photo: '🥋',
        beltHistory: [{ belt: athleteData.belt || 'White Belt', date: new Date().toISOString().split('T')[0] }],
        achievements: [],
        ...athleteData
      };
      this.state.athletes.push(newAthlete);
      this.saveState();
      
      // Also register a payment transaction
      this.addTransaction({
        payer: athleteData.name,
        type: 'Athlete Registration',
        amount: 500,
        method: 'UPI'
      });

      return newAthlete;
    }

    approveAthlete(athleteId) {
      const idx = this.state.athletes.findIndex(a => a.id === athleteId);
      if (idx !== -1) {
        this.state.athletes[idx].status = 'Active';
        
        // Generate a verified certificate for membership registration
        const athlete = this.state.athletes[idx];
        const certId = `AAKA-CERT-${100 + this.state.certificates.length + 1}`;
        this.state.certificates.push({
          id: certId,
          holderName: athlete.name,
          type: 'Official Athlete Membership',
          number: `MEM-${athlete.id}`,
          date: new Date().toISOString().split('T')[0],
          issueBy: 'AAKA Secretariat',
          status: 'Verified'
        });
        
        this.saveState();
        return true;
      }
      return false;
    }

    // Transactions Helper
    addTransaction(tx) {
      const id = `TXN-${700 + this.state.finance.length + 1}`;
      const newTx = {
        id,
        date: new Date().toISOString().split('T')[0],
        status: 'Success',
        ...tx
      };
      this.state.finance.push(newTx);
      this.saveState();
      return newTx;
    }

    // Tournament Scoring Simulation
    updateTournamentMatch(matchId, score1, score2, isFinished = false) {
      const liveTourney = this.state.tournaments.find(t => t.status === 'Live');
      if (liveTourney && liveTourney.bracket) {
        const matches = liveTourney.bracket.matches;
        const match = matches.find(m => m.matchId === matchId);
        if (match) {
          match.competitor1.score = String(score1);
          match.competitor2.score = String(score2);
          
          if (isFinished) {
            match.status = 'Completed';
            const winner = score1 > score2 ? match.competitor1 : match.competitor2;
            const loser = score1 > score2 ? match.competitor2 : match.competitor1;
            match.competitor1.winner = score1 > score2;
            match.competitor2.winner = score2 > score1;
            
            // Log scores
            if (!match.scoresLog) match.scoresLog = [];
            match.scoresLog.push({ time: '3:00', event: 'Match Concluded', player: score1 > score2 ? 1 : 2 });
            
            // Advance in bracket if applicable (in our static 4-man bracket, match 1 and 2 advance to match 3)
            const finals = liveTourney.bracket.finals;
            if (matchId === 1) {
              finals.competitor1.name = winner.name;
              finals.competitor1.club = winner.club;
            } else if (matchId === 2) {
              finals.competitor2.name = winner.name;
              finals.competitor2.club = winner.club;
            }
          } else {
            // Add live score event log
            if (!match.scoresLog) match.scoresLog = [];
            const actionType = Math.random() > 0.5 ? 'Ippon (3 Points)' : 'Yuko (1 Point)';
            const scoringPlayer = Math.random() > 0.5 ? 1 : 2;
            match.scoresLog.push({
              time: '1:' + String(Math.floor(Math.random() * 60)).padStart(2, '0'),
              event: actionType,
              player: scoringPlayer
            });
          }
          this.saveState();
          return true;
        }
      }
      return false;
    }

    addNews(newsItem) {
      const id = `NEWS-${String(this.state.news.length + 1).padStart(3, '0')}`;
      const newItem = {
        id,
        date: new Date().toISOString().split('T')[0],
        ...newsItem
      };
      this.state.news.unshift(newItem);
      this.saveState();
      return newItem;
    }

    addInquiry(inquiryData) {
      const id = `INQ-${String(this.state.inquiries.length + 1).padStart(3, '0')}`;
      const newInquiry = {
        id,
        date: new Date().toISOString().split('T')[0],
        ...inquiryData
      };
      this.state.inquiries.push(newInquiry);
      this.saveState();
      return newInquiry;
    }

    addClub(clubData) {
      const id = `AAKA-CLU-${String(this.state.clubs.length + 401)}`;
      const newClub = {
        id,
        status: 'Pending',
        athletesCount: 0,
        coachesCount: 0,
        ...clubData
      };
      this.state.clubs.push(newClub);
      this.saveState();
      return newClub;
    }

    approveClub(clubId) {
      const club = this.state.clubs.find(c => c.id === clubId);
      if (club) {
        club.status = 'Verified';
        this.saveState();
        return true;
      }
      return false;
    }

    addAdmission(admissionData) {
      const id = `ADM-${String(this.state.admissions.length + 1).padStart(3, '0')}`;
      const newAdmission = {
        id,
        date: new Date().toISOString().split('T')[0],
        status: 'Pending',
        ...admissionData
      };
      this.state.admissions.push(newAdmission);
      this.saveState();
      return newAdmission;
    }

    addClubReview(athleteId, clubName, rating, comment) {
      const id = `REV-${String(this.state.reviews.length + 1).padStart(3, '0')}`;
      
      const clubs = this.getData('clubs') || [];
      const targetClub = clubs.find(c => c.name === clubName);
      const clubId = targetClub ? targetClub.id : 'UNKNOWN';
      
      const athletes = this.getData('athletes') || [];
      const athlete = athletes.find(a => a.id === athleteId);
      const athleteName = athlete ? athlete.name : 'Anonymous Athlete';

      const newReview = {
        id,
        athleteId,
        athleteName,
        clubId,
        clubName,
        rating: parseInt(rating),
        comment,
        date: new Date().toISOString().split('T')[0]
      };
      this.state.reviews.push(newReview);
      this.saveState();
      return newReview;
    }

    getClubAverageRating(clubName) {
      const reviews = this.state.reviews || [];
      const clubReviews = reviews.filter(r => r.clubName === clubName);
      if (clubReviews.length === 0) return 0;
      const sum = clubReviews.reduce((acc, r) => acc + r.rating, 0);
      return (sum / clubReviews.length).toFixed(1);
    }
  }

  // Bind to window global space
  window.AAKA = window.AAKA || {};
  window.AAKA.StateManager = new StateManager();
})();
