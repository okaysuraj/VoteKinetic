export function serializeResults(report: any, format: 'JSON' | 'CSV'): string {
  if (format === 'JSON') return JSON.stringify(report, null, 2);
  const cell = (value: unknown) => {
    const text = String(value ?? '');
    const safe = typeof value === 'string' && /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
    return '"' + safe.replaceAll('"', '""') + '"';
  };
  const rows = [['Candidate', 'Votes', 'Percentage'], ...(report?.data?.candidates || []).map((candidate: any) => [candidate.name, candidate.votes, candidate.percentage])];
  return rows.map(row => row.map(cell).join(',')).join('\r\n');
}
