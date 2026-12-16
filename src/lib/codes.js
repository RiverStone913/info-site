// 수업 쪽의 예제 코드를 빌드할 때 모은다. 대상은 두 가지다.
//   - <TraceSim id="…" title="…" />  한 줄씩 실행해 보기
//   - <CodeBox title="…" code={…} />  코랩에 옮겨 쓸 코드
// 교사용 쪽에서 코드마다 학생 화면에 보일지 숨길지 고르려면 코드마다 이름표(id)가 필요하다.
// 이름표는 "쪽 이름-해시"(예: d18p2-1k3x9af)다. 쪽 안의 순서로 만들지 않으므로 코드를 끼워 넣거나 순서를 바꿔도 다른 코드의 이름표는 그대로다.
//   - TraceSim 은 id 속성으로 만든다(제목을 고쳐도 그대로).
//   - CodeBox 는 제목으로 만든다(제목을 고치면 새 코드로 여겨져 다시 '보임'이 된다).
const raw = import.meta.glob('../pages/lesson/*/*.astro', { query: '?raw', import: 'default', eager: true });

export const TRACE_TITLE = '한 줄씩 실행해 보기';

function hash(text) { // FNV-1a 32비트
  let h = 0x811c9dc5;
  for (const ch of new TextEncoder().encode(text)) {
    h ^= ch;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

/** kind: 'trace'(TraceSim, key = id 속성) | 'box'(CodeBox, key = 제목) */
export const codeId = (page, kind, key) => `${page}-${hash(`${kind}:${key}`)}`;

/** '/info-site/lesson/18/2/' → 'd18p2'. 수업 쪽이 아니면 ''. */
export function pageOf(pathname) {
  const m = String(pathname).match(/lesson\/(\d\d)\/(\d)\/?(?:index\.html)?$/);
  return m ? `d${m[1]}p${m[2]}` : '';
}

const attr = (attrs, name) => {
  const m = attrs.match(new RegExp(`\\b${name}="([^"]*)"`)) || attrs.match(new RegExp(`\\b${name}='([^']*)'`));
  return m ? m[1] : null;
};

export const codes = [];
for (const [path, src] of Object.entries(raw)) {
  const m = path.match(/lesson\/(\d\d)\/(\d)\.astro$/);
  if (!m) continue;
  const page = `d${m[1]}p${m[2]}`;
  const seen = new Set();
  for (const x of src.matchAll(/<(TraceSim|CodeBox)\b([^>]*)>/g)) {
    const kind = x[1] === 'TraceSim' ? 'trace' : 'box';
    const attrs = x[2];
    if (/\btitle=\{/.test(attrs)) throw new Error(`${path}: <${x[1]}> 의 title 은 따옴표로 쓴 글자여야 해요(교사용 "예제 코드 공개" 목록이 제목을 읽어요).`);
    let title = attr(attrs, 'title');
    let key;
    if (kind === 'trace') {
      key = attr(attrs, 'id');
      if (!key) throw new Error(`${path}: <TraceSim> 의 id 는 따옴표로 쓴 글자여야 해요.`);
      title = title || TRACE_TITLE;
    } else {
      if (!title) throw new Error(`${path}: <CodeBox> 에는 title 이 있어야 해요(교사용 "예제 코드 공개" 목록에 나오는 이름).`);
      key = title;
    }
    const id = codeId(page, kind, key);
    if (seen.has(id)) throw new Error(`${path}: 한 쪽 안에 ${kind === 'trace' ? 'id' : '제목'}가 같은 <${x[1]}> 이 둘 있어요("${key}"). 다르게 해 주세요.`);
    seen.add(id);
    codes.push({ id, page, day: Number(m[1]), period: Number(m[2]), kind, title, blanks: kind === 'box' && /(^|\s)blanks(?=[\s=/]|$)/.test(attrs) });
  }
}
// 같은 차시 안에서는 쪽에 나온 차례 그대로 둔다(정렬은 안정적이다).
codes.sort((a, b) => a.day - b.day || a.period - b.period);

export const codesOf = (day = null) => codes.filter((x) => day === null || x.day === day);
