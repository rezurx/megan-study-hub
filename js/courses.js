// The course list. Adding a course to the hub is one entry here.
//
// Fields:
//   id          short unique id (letters, digits, dashes)
//   name        what Megan sees on the card
//   codes       course codes at her college, shown under the name
//   icon        card icon image (square, transparent). Optional; `emoji` is the fallback
//   avatar      small round picture of Megan for this subject, used in Study today. Optional
//   emoji       fallback icon when there is no image yet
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
    icon: 'img/courses/ap.webp',
    avatar: 'img/avatars/nursing.webp',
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
    icon: 'img/courses/chem.webp',
    avatar: 'img/avatars/chem.webp',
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
    icon: 'img/courses/soc.webp',
    avatar: 'img/avatars/soc.webp',
    color: '#b45309',
    status: 'planned',
    exams: [],
  },
  {
    id: 'comm',
    name: 'Fundamentals of Communication',
    codes: ['COMM 2025'],
    emoji: '🎤',
    icon: 'img/courses/comm.webp',
    avatar: 'img/avatars/comm.webp',
    color: '#be185d',
    status: 'planned',
    exams: [],
  },
];
