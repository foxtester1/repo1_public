const IDENTIFIER = /\b[A-Z][A-Z0-9]{1,9}-\d+\b/g;

export function extractTaskIdentifiers(text: string): string[] {
  return Array.from(new Set(text.match(IDENTIFIER) ?? []));
}

export function linkTasksFromBranch(branch: string, commitMessage: string): string[] {
  return extractTaskIdentifiers(`${branch} ${commitMessage}`);
}
