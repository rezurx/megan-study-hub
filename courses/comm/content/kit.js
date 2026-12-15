// Small helpers so unit files stay readable.
// q(): a quiz question. An array answer makes it "select all that apply". Choices are shuffled when
// shown, so the order written here does not matter (and "all of the above" style choices are banned).
export const q = (id, lesson, level, stem, choices, answer, explain, tags = []) =>
  ({ id, lesson, level, type: Array.isArray(answer) ? 'sata' : 'mc', tags, stem, choices, answer, explain });
export const card = (front, back) => ({ front, back });
export const term = (t, def, lesson, say) => (say ? { term: t, say, def, lesson } : { term: t, def, lesson });
