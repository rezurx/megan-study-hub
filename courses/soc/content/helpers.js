// Small helpers so question lists stay readable.
// mc(id, lesson, level, stem, choices, answer index, explanation, tags)
// sata(...) is the same, with an array of correct indexes.
// Tag scenario questions 'apply' so they show up in the "Apply it" quiz.
export const mc = (id, lesson, level, stem, choices, answer, explain, tags = []) => ({ id, lesson, level, type: 'mc', tags, stem, choices, answer, explain });
export const sata = (id, lesson, level, stem, choices, answer, explain, tags = []) => ({ id, lesson, level, type: 'sata', tags, stem, choices, answer, explain });

// Merge build-out content (content/more/<unit>.js) into a unit:
// new lessons are appended; `sections` and `flashcards` keyed by an existing lesson id are
// added to that lesson; questions, glossary and `who` entries are appended.
export function extend(unit, more = {}) {
  const lessons = unit.lessons.map((l) => ({
    ...l,
    sections: [...l.sections, ...(more.sections?.[l.id] || [])],
    flashcards: [...(l.flashcards || []), ...(more.flashcards?.[l.id] || [])],
  }));
  return {
    ...unit,
    lessons: [...lessons, ...(more.lessons || [])],
    questions: [...(unit.questions || []), ...(more.questions || [])],
    glossary: [...(unit.glossary || []), ...(more.glossary || [])],
    who: [...(unit.who || []), ...(more.who || [])],
  };
}
