/** Read-only port of the canonical Python table and retirement reader. */
export const markers = {
  '`[ ]`': 'pending', '`[+]`': 'completed', '`[~]`': 'in_progress',
  '`[!]`': 'blocked', '`[X]`': 'cancelled', '`[-]`': 'historical',
} as const;
export type State = typeof markers[keyof typeof markers];
export interface TableRow { cells: string[]; line: number }
export interface TaskRow extends TableRow { item: string; state: State }
export const validId = /^[A-Z](?:0[1-9]|[1-9][0-9]+)$/;
export const validRecordId = /^[A-Z](?:0[1-9]|[1-9][0-9]+)(?:-(?:0[1-9]|[1-9][0-9]))?$/;
export function recordIdentity(name: string): { id: string; kind: 'status' | 'amend' | 'option'; parent?: string } | undefined {
  const root = name.match(/^status-([A-Z](?:0[1-9]|[1-9][0-9]+))\.md$/);
  if (root) return { id: root[1], kind: 'status' };
  const child = name.match(/^(amend|option)-([A-Z](?:0[1-9]|[1-9][0-9]+))-((?:0[1-9]|[1-9][0-9]))\.md$/);
  if (child) return { id: `${child[2]}-${child[3]}`, kind: child[1] as 'amend' | 'option', parent: child[2] };
}
const linesOf = (text: string) => text.split(/\r\n|[\n\r\v\f\x1c-\x1e\x85\u2028\u2029]/);
export function unfencedLines(text: string): [number, string][] {
  let char = '', length = 0;
  const result: [number, string][] = [];
  linesOf(text).forEach((line, i) => {
    const stripped = line.replace(/^ */, '');
    const indent = line.length - stripped.length;
    const fence = indent <= 3 ? stripped.match(/^(`{3,}|~{3,})/) : null;
    if (fence) {
      const token = fence[1];
      if (!char) { char = token[0]; length = token.length; }
      else if (token[0] === char && token.length >= length && !stripped.slice(token.length).trim()) char = '';
    } else if (!char && indent <= 3) result.push([i + 1, stripped]);
  });
  return result;
}
export function tableCells(line: string): string[] {
  const cells: string[] = []; let current = '';
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '\\' && line[i + 1] === '|') { current += '|'; i++; }
    else if (line[i] === '|') { cells.push(current.trim()); current = ''; }
    else current += line[i];
  }
  cells.push(current.trim());
  if (!cells[0]) cells.shift();
  if (!cells.at(-1)) cells.pop();
  return cells;
}
export function tableRows(text: string): TableRow[] {
  return unfencedLines(text).filter(([, s]) => s.startsWith('|'))
    .map(([line, s]) => ({ line, cells: tableCells(s) })).filter(r => r.cells.length >= 2);
}
const markerLike = /\[(?:\s+|\s*[+~!Xx?-]\s*)\]/;
const notesHeaders = new Set(['notes', 'note', 'comment', 'comments', 'remark', 'remarks', 'evidence', 'detail', 'details', 'reason']);
const legendHeaders = new Set(['symbol', 'marker', 'mark', 'icon', 'state', 'status', 'legend']);
const plainHeader = (cell: string) => cell.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`\[\]]/g, '').trim().toLowerCase();
interface StatusTableRow extends TableRow { stateIndex: number; stateCell: string; isHeader: boolean; headers: string[] }
/** Exclude review-iteration tables, whose State is not a task marker. */
function statusTableRows(text: string): StatusTableRow[] {
  const result: StatusTableRow[] = [];
  let inReviewTable = false, previous = 0, stateIndex = 1, headers: string[] = [], tableStart = true;
  for (const row of tableRows(text)) {
    if (row.line !== previous + 1) { inReviewTable = false; stateIndex = 1; headers = []; tableStart = true; }
    previous = row.line;
    const cells = row.cells, lowered = cells.map(c => c.toLowerCase()), isHeader = tableStart;
    if (isHeader && lowered.indexOf('state', 1) >= 1 && !markerLike.test(cells[1])) { stateIndex = lowered.indexOf('state', 1); headers = cells; }
    tableStart = false;
    const stateCell = cells[stateIndex] ?? '';
    if (isHeader && stateCell.toLowerCase() === 'state') inReviewTable = lowered[0] === 'iteration';
    else if (isHeader && lowered.join('\n') === ['#', 'finding', 'severity', 'disposition'].join('\n')) inReviewTable = true;
    if (!inReviewTable) result.push({ ...row, stateIndex, stateCell, isHeader, headers });
  }
  return result;
}
export interface DetailedTaskRow extends TaskRow { stateIndex: number; headers: string[] }
export function statusTaskRows(text: string): DetailedTaskRow[] {
  return statusTableRows(text).flatMap(r => {
    const state = Object.hasOwn(markers, r.stateCell) ? markers[r.stateCell as keyof typeof markers] : undefined;
    return state ? [{ item: r.cells[0], state, cells: r.cells, line: r.line, stateIndex: r.stateIndex, headers: r.headers }] : [];
  });
}
export function statusRows(text: string): TaskRow[] {
  return statusTaskRows(text).map(({ item, state, cells, line }) => ({ item, state, cells, line }));
}
/** Note cells chosen by column role: named notes columns, else the cells after State. */
export function statusNotes(row: DetailedTaskRow): string[] {
  const named = row.cells.map((_, i) => i).filter(i => i >= 1 && i !== row.stateIndex && i < row.headers.length && notesHeaders.has(plainHeader(row.headers[i])));
  return named.length ? named.map(i => row.cells[i]) : row.cells.slice(row.stateIndex + 1);
}
export function statusMarkerProblems(text: string, firstColumn = true): string[] {
  let inTaskTable = false, inLegendTable = false, previous = 0; const problems: string[] = [];
  for (const row of statusTableRows(text)) {
    const { cells, line } = row, state = row.stateCell;
    if (line !== previous + 1) { inTaskTable = false; inLegendTable = false; }
    previous = line;
    if (row.isHeader) {
      inLegendTable = legendHeaders.has(plainHeader(cells[0]));
      if (state.toLowerCase() === 'state') { inTaskTable = true; continue; }
    }
    if (cells.every(c => /^:?-+:?$/.test(c))) continue;
    if (Object.hasOwn(markers, state)) continue;
    const firstColumnProblem = firstColumn && markerLike.test(cells[0]) && !(inLegendTable && Object.hasOwn(markers, cells[0]));
    if (inTaskTable || markerLike.test(state) || firstColumnProblem) problems.push(`line ${line}: unknown or non-backticked state marker`);
    else if (cells.slice(2).some(c => markerLike.test(c))) problems.push(`line ${line}: state marker outside the legacy second column; repeat the State header`);
  }
  return problems;
}
export interface StageEntry { id: string; line: number; name?: string; intent?: string }
export interface StageOverview { current?: string; entries: StageEntry[]; problems: string[] }
export function stageOverview(text: string): StageOverview {
  const entries: StageEntry[] = [], problems: string[] = [];
  let current: string | undefined, entry: StageEntry | undefined;
  for (const [line, content] of unfencedLines(text)) {
    const selected = content.match(/^\*\*Current stage\.\*\*\s+(\S+)\s*$/);
    if (selected) {
      if (current) problems.push('more than one current stage declaration');
      current = selected[1];
    }
    const heading = content.match(/^## (STG-\d+)(?:\s|$)/);
    if (heading) {
      entry = { id: heading[1], line };
      entries.push(entry);
    } else if (content.startsWith('## ')) entry = undefined;
    const field = content.match(/^\*\*(Name|Intent)\.\*\*\s+(.+)$/);
    if (entry && field) entry[field[1] === 'Name' ? 'name' : 'intent'] = field[2];
  }
  const validStageId = /^STG-(?:0[1-9]|[1-9]\d+)$/;
  if (!current || !validStageId.test(current)) problems.push('current stage ID is missing or invalid');
  const seen = new Set<string>();
  for (const stage of entries) {
    if (!validStageId.test(stage.id)) problems.push(`invalid stage ID: ${stage.id}`);
    if (seen.has(stage.id)) problems.push(`duplicate stage ID: ${stage.id}`);
    seen.add(stage.id);
  }
  if (current && !seen.has(current)) problems.push(`current stage ${current} has no stage entry`);
  return { current, entries, problems };
}
function requireThat(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
function splitKeepEnds(text: string): string[] {
  return text.match(/[^\r\n\v\f\x1c-\x1e\x85\u2028\u2029]*(?:\r\n|[\n\r\v\f\x1c-\x1e\x85\u2028\u2029]|$)/g)?.filter(Boolean) || [];
}
function fencedDocument(text: string): string {
  const lines = splitKeepEnds(text.trim());
  const token = lines[0]?.trim().match(/^(`{3,}|~{3,})markdown$/)?.[1];
  requireThat(token && lines.length >= 3, 'expected one fenced markdown document');
  const closing = new RegExp('^' + token[0] + '{' + token.length + ',}\\s*$');
  requireThat(closing.test(lines.at(-1)!) && !lines.slice(1, -1).some(l => closing.test(l)), 'document fence closes early or is missing');
  return lines.slice(1, -1).join('');
}
const ownerReviewDispositions = new Set(['waived by owner', 'not run']);
export interface RetiredRecord { metadata: Record<string, string>; specification: string; status: string }
export function retiredRecord(text: string, name: string): RetiredRecord {
  const identity = recordIdentity(name), id = identity?.id;
  requireThat(id, 'invalid retired status ID or child suffix');
  const lines = splitKeepEnds(text);
  const headings = unfencedLines(text).filter(([, s]) => s.startsWith('## '));
  requireThat(headings.length === 2 && headings[0][1] === '## Milestone specification' && headings[1][1] === '## Status record', 'expected Milestone specification and Status record sections');
  const metadata: Record<string, string> = Object.create(null);
  for (const [, line] of unfencedLines(lines.slice(0, headings[0][0] - 1).join(''))) {
    const match = line.match(/^\*\*([\w ]+)\.\*\* (.+)$/);
    if (!match) continue;
    requireThat(!Object.hasOwn(metadata, match[1]), `duplicate retirement field: ${match[1]}`);
    metadata[match[1]] = match[2].trim();
  }
  const required = ['Milestone', 'Outcome', 'Retired', 'Source status', 'Source specification', 'Evidence', 'Worktree', 'Review', 'Review iterations', 'Verification', 'Consolidated into'];
  requireThat(required.every(k => metadata[k]), 'missing retirement metadata');
  requireThat(metadata.Milestone === id, 'retired milestone ID does not match its filename');
  requireThat([`memory-bank/${name}`, `tabilet/memory-bank/${name}`].includes(metadata['Source status']), 'source status path does not match the retired ID');
  requireThat(/^(?:tabilet\/)?memory-bank\/milestone\.md#\S+$/.test(metadata['Source specification']) ||
    (identity?.kind !== 'status' && metadata['Source specification'] === `tabilet/memory-bank/${name}`), 'missing original milestone specification anchor');
  requireThat(['completed', 'cancelled', 'superseded'].includes(metadata.Outcome), 'invalid retirement outcome');
  requireThat(/^\d{4}-\d{2}-\d{2}$/.test(metadata.Retired) && !metadata.Retired.startsWith('0000') && Number.isFinite(Date.parse(metadata.Retired)) && new Date(metadata.Retired).toISOString().slice(0, 10) === metadata.Retired, 'retirement date must use YYYY-MM-DD');
  requireThat(/^(?:[0-9a-f]{40}|[0-9a-f]{64}|unversioned)$/.test(metadata.Evidence), 'evidence must be a full commit or unversioned');
  requireThat(['clean', 'includes uncommitted changes', 'unversioned'].includes(metadata.Worktree), 'invalid worktree provenance');
  requireThat((metadata.Evidence === 'unversioned') === (metadata.Worktree === 'unversioned'), 'inconsistent unversioned provenance');
  const specification = fencedDocument(lines.slice(headings[0][0], headings[1][0] - 1).join(''));
  const status = fencedDocument(lines.slice(headings[1][0]).join(''));
  const rows = statusTaskRows(status);
  const rowlessDisposition = identity?.kind === 'option' && ['cancelled', 'superseded'].includes(metadata.Outcome) && !rows.length;
  if (rowlessDisposition && metadata.Review === 'not applicable' && metadata['Review iterations'] === '0') {
    // A declined or superseded rowless option records a disposition, not acceptance.
  } else if (metadata.Review === 'legacy')
    requireThat(metadata['Review iterations'] === 'not recorded' && !!metadata['Legacy closure'] && metadata.Outcome === 'completed', 'legacy retirement requires completed outcome, not recorded iterations, and a Legacy closure note');
  else {
    const limit = metadata['Review limit'] ?? '10';
    requireThat(/^[1-9][0-9]*$/.test(limit), 'retirement review limit must be a positive integer');
    requireThat(BigInt(limit) <= 10n || !!metadata['Review limit approval']?.trim(), 'retirement above the default review limit needs approval provenance');
    const iterations = metadata['Review iterations'];
    if (ownerReviewDispositions.has(metadata.Review)) {
      // A recorded owner decision stands in for the closing review. Reading it is
      // history only; this dashboard never writes or approves one.
      requireThat(/^(?:0|[1-9][0-9]*)$/.test(iterations) && BigInt(iterations) <= BigInt(limit), 'owner review disposition needs the recorded closing-review counter within its limit');
      requireThat(metadata.Review !== 'not run' || (metadata.Outcome !== 'completed' && iterations === '0' && !rows.some(r => r.state === 'completed')), 'a review that was not run needs a cancelled or superseded outcome, 0 iterations, and no delivered row');
      requireThat(metadata.Review !== 'waived by owner' || metadata.Outcome !== 'completed' || !!metadata['Review waiver']?.trim(), 'a completed retirement with a waived review needs its Review waiver source');
    } else
      requireThat(metadata.Review === 'passed' && /^[1-9][0-9]*$/.test(iterations) && BigInt(iterations) <= BigInt(limit), 'retirement requires a passed review within its recorded limit (default 10)');
  }
  requireThat(metadata.Outcome === 'completed' || metadata.Disposition, 'cancellation or supersession needs its authorized disposition');
  requireThat(metadata.Outcome !== 'superseded' || metadata.Successor, 'supersession needs its accepted successor');
  requireThat(specification.trim() && status.trim(), 'retired source documents are empty');
  const specHeadings = unfencedLines(specification).filter(([, s]) => s.startsWith('## '));
  requireThat(specHeadings.length >= 1 && (identity?.kind !== 'status' || specHeadings.length === 1) && new RegExp('^## ' + id + '(?:\\s|$)').test(specHeadings[0][1]), 'retired specification does not match its milestone ID');
  const problems = statusMarkerProblems(status);
  requireThat(!problems.length, 'retired task has an ' + problems.join('; '));
  requireThat((rows.length || rowlessDisposition) && rows.every(r => !['pending', 'in_progress', 'blocked'].includes(r.state)), 'retired status must contain only closed task rows');
  requireThat(rows.every(r => r.state !== 'historical' || /\bsuccessor\b\s*:?\s+\S/i.test(statusNotes(r).join(' '))), 'closed-historical row has no named successor');
  return { metadata, specification, status };
}

/** Local Markdown links only; never fetch external resources or interpret HTML. */
export function localLinks(text: string, source: string): { label: string; path: string }[] {
  const links: { label: string; path: string }[] = [];
  for (const [, line] of unfencedLines(text)) for (const m of line.matchAll(/(?<!!)\[([^\]]+)\]\((<[^>]+>|[^\s)]+)(?:\s+"[^"]*")?\)/g)) {
    const raw = m[2].replace(/^<|>$/g, '').split('#')[0];
    if (!raw || /^[a-z][a-z\d+.-]*:|^\/\//i.test(raw)) continue;
    let decoded: string; try { decoded = decodeURIComponent(raw); } catch { continue; }
    if (/[\x00-\x1f\\]/.test(decoded)) continue;
    const parts = (decoded.startsWith('/') ? decoded : source.slice(0, source.lastIndexOf('/') + 1) + decoded).split('/');
    const stack: string[] = [];
    for (const p of parts) { if (p === '..' && stack.length && stack.at(-1) !== '..') stack.pop(); else if (p !== '.' && p !== '') stack.push(p); }
    links.push({ label: m[1], path: (decoded.startsWith('/') ? '/' : '') + stack.join('/') });
  }
  return links;
}

export function reviewEvidence(text: string) {
  const lines = unfencedLines(text);
  const evidence = lines.filter(([, s]) => /review|verif|acceptance|consolidat/i.test(s));
  const limits = lines.flatMap(([, s]) => {
    const m = s.match(/^(?:\*\*)?(?:Review limit|REVIEW_MAX_ITERATIONS)(?:\.\*\*|\*\*:|:|\.)\s*(\d+)\s*$/i);
    return m ? [Number(m[1])] : [];
  });
  const ceilings = [...new Set(limits)];
  const counters = lines.flatMap(([, s]) => {
    const m = s.match(/^(?:\*\*)?(?:Current review iteration|Review iterations|Review iteration|Review counter)(?:\.\*\*|\*\*:|:|\.)\s*(\d+)(?:\s*\/\s*(\d+))?\s*$/i);
    return m ? [{ value: Number(m[1]), denominator: m[2] ? Number(m[2]) : undefined }] : [];
  });
  const values = [...new Set(counters.map(c => c.value))];
  const limit = ceilings.length ? ceilings[0] : 10;
  const valid = ceilings.length <= 1 && Number.isSafeInteger(limit) && limit > 0 &&
    counters.every(c => Number.isSafeInteger(c.value) && (c.denominator === undefined || c.denominator === limit));
  return { evidence, counter: valid && values.length === 1 && values[0] >= 1 && values[0] <= limit ? `${values[0]}/${limit}` : values.length || !valid ? 'Conflicting or invalid' : 'Unknown' };
}
