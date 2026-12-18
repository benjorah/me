export function topicsOf(stack, { hidden, renamed }) {
  return stack.filter((technology) => !hidden.includes(technology)).map((technology) => renamed[technology] ?? technology);
}

export function topicsIn(stacks, menu) {
  return [...new Set(stacks.flatMap((stack) => topicsOf(stack, menu)))];
}
