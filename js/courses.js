// The course list. Adding a course to the hub is one entry here.
//
// Fields:
//   id          short unique id (letters, digits, dashes)
//   name        what Megan sees on the card
//   codes       course codes at her college, shown under the name
//   emoji       card icon
//   color       card accent color (hex)
//   status      'live' (has an app) or 'planned' (shows as "coming soon")
//   url         where the course app lives. Must be on the same site as the hub
//               (https://rezurx.github.io/...) so the hub can read saved progress.
//   storageKey  the localStorage key the course app saves progress under
//   format      how to read that saved progress. 'tutor-v1' is the shape used by the
//               A&P and Chem tutors (see js/summary.js). A new format means a new reader there.
//   lessonCount number of lessons in the app, for the progress bar. Optional. If the app grows,
//               update this number (npm test in the course repo prints nothing for it yet).
//   links       shortcuts into the course app (hash routes)
//   exams       exam dates known ahead of time: [{ name, date: 'YYYY-MM-DD' }]. Megan can also
//               add or edit dates from the hub; those are saved on her device.

// Who and where. School specific details live here and in the course entries below, never in
// the page code, so the hub can be reused for another school (for example MTSU) or student.
export const SITE = {
  title: "Megan's Study Hub",
  student: 'Megan',          // used until a class app has her name saved
  school: 'Volunteer State Community College',
  program: 'Nursing A.A.S.',
};

export const COURSES = [
  {
    id: 'ap',
    name: 'Anatomy & Physiology',
    codes: ['BIOL 2010', 'BIOL 2020'],
    emoji: '🫀',
    color: '#0f766e',
    status: 'live',
    url: 'https://rezurx.github.io/Anatomy-Physiology/',
    storageKey: 'ap-tutor-v1',
    format: 'tutor-v1',
    lessonCount: 63,
    links: { review: '#/review', quiz: '#/quiz', exams: '#/exams' },
    exams: [],
  },
  {
    id: 'chem',
    name: 'Chemistry',
    codes: ['CHEM 1030'],
    emoji: '⚗️',
    color: '#6d28d9',
    status: 'live',
    url: 'https://rezurx.github.io/chemistry/',
    storageKey: 'chem-tutor-v1',
    format: 'tutor-v1',
    lessonCount: 42,
    links: { review: '#/review', quiz: '#/quiz', exams: '#/exams' },
    exams: [],
  },
  {
    id: 'soc',
    name: 'Sociology',
    codes: ['SOCI 1010'],
    emoji: '🧑‍🤝‍🧑',
    color: '#b45309',
    status: 'live',
    url: 'https://rezurx.github.io/megan-study-hub/courses/soc/',
    storageKey: 'soc-tutor-v1',
    format: 'tutor-v1',
    lessonCount: 48,
    links: { review: '#/review', quiz: '#/quiz', exams: '#/exams' },
    exams: [],
  },
  {
    id: 'comm',
    name: 'Fundamentals of Communication',
    codes: ['COMM 2025'],
    emoji: '🎤',
    color: '#be185d',
    status: 'live',
    url: 'https://rezurx.github.io/megan-study-hub/courses/comm/',
    storageKey: 'comm-tutor-v1',
    format: 'tutor-v1',
    lessonCount: 45,
    links: { review: '#/review', quiz: '#/quiz', exams: '#/exams' },
    exams: [],
  },
  // Future courses in the Vol State Nursing A.A.S. sequence (placeholders until each has an app).
  // A&P I and II (BIOL 2010 / 2020) are both covered by the live A&P card above.
  {
    id: 'micro',
    name: 'Microbiology',
    codes: ['BIOL 2230'],
    emoji: '🦠',
    color: '#15803d',
    status: 'planned',
    exams: [],
  },
  {
    id: 'nrsg-fund',
    name: 'Fundamentals of Nursing',
    codes: ['NRSG 1710'],
    emoji: '🩺',
    color: '#1d4ed8',
    status: 'planned',
    exams: [],
  },
  {
    id: 'nrsg-ms1',
    name: 'Medical-Surgical Nursing I',
    codes: ['NRSG 1720'],
    emoji: '🏥',
    color: '#0369a1',
    status: 'planned',
    exams: [],
  },
  {
    id: 'nrsg-womens',
    name: 'Women\'s Health',
    codes: ['NRSG 1320'],
    emoji: '🤰',
    color: '#c026d3',
    status: 'planned',
    exams: [],
  },
  {
    id: 'nrsg-mental',
    name: 'Mental Health',
    codes: ['NRSG 1340'],
    emoji: '🧠',
    color: '#7c3aed',
    status: 'planned',
    exams: [],
  },
  {
    id: 'nrsg-peds',
    name: 'Pediatrics',
    codes: ['NRSG 1330'],
    emoji: '🧸',
    color: '#ea580c',
    status: 'planned',
    exams: [],
  },
  {
    id: 'nrsg-ms2',
    name: 'Medical-Surgical Nursing II',
    codes: ['NRSG 2730'],
    emoji: '💉',
    color: '#0e7490',
    status: 'planned',
    exams: [],
  },
  {
    id: 'nrsg-pro',
    name: 'Professional Practice',
    codes: ['NRSG 2240'],
    emoji: '📋',
    color: '#4d7c0f',
    status: 'planned',
    exams: [],
  },
  {
    id: 'nrsg-ms3',
    name: 'Medical-Surgical Nursing III',
    codes: ['NRSG 2740'],
    emoji: '❤️‍🩹',
    color: '#b91c1c',
    status: 'planned',
    exams: [],
  },
];
