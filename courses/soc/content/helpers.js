// Small helpers so question lists stay readable.
// mc(id, lesson, level, stem, choices, answer index, explanation, tags)
// sata(...) is the same, with an array of correct indexes.
// Tag scenario questions 'apply' so they show up in the "Apply it" quiz.
export const mc = (id, lesson, level, stem, choices, answer, explain, tags = []) => ({ id, lesson, level, type: 'mc', tags, stem, choices, answer, explain });
export const sata = (id, lesson, level, stem, choices, answer, explain, tags = []) => ({ id, lesson, level, type: 'sata', tags, stem, choices, answer, explain });
