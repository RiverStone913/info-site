// 사이트를 고친 기록(버전 기록). 빌드할 때 git 의 커밋 기록을 읽어 만든다. 따로 적어 두는 파일은 없다.
// - 버전 번호는 첫 커밋부터 센 차례다(v1, v2, …). 커밋을 하나 올릴 때마다 하나씩 늘어난다.
// - GitHub Actions 에서 빌드할 때는 기록 전체를 받아야 한다(.github/workflows/deploy.yml 의 fetch-depth: 0).
//   기록을 읽지 못하면(git 이 없거나 기록이 한 개뿐인 얕은 사본) 읽은 만큼만 보여 주고 partial 을 true 로 둔다.
import { execFileSync } from 'node:child_process';

const git = (args) => execFileSync('git', ['-c', 'core.quotepath=false', ...args], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });

// 한국 시간으로 날짜와 시각을 적는다(빌드하는 컴퓨터의 시간대와 관계없이).
const KST = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
const kst = (iso) => { const [date, time] = KST.format(new Date(iso)).split(' '); return { date, time }; };
const WEEKDAY = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', weekday: 'short' });

// 커밋 글 끝의 꼬리말(만든 도구 표시 등)은 기록에 보이지 않게 한다.
const TRAILER = /^(Co-Authored-By|Claude-Session|Signed-off-by):/i;
const bodyLines = (body) => {
  const lines = body.split('\n').map((l) => l.trimEnd()).filter((l) => !TRAILER.test(l.trim()));
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  return lines;
};

let list = [];
let partial = false;
let repo = '';
try {
  const out = git(['log', '--name-only', '--format=%x1e%h%x1f%H%x1f%aI%x1f%s%x1f%b%x1f']);
  list = out.split('\x1e').filter((x) => x.trim()).map((rec) => {
    const [short, full, iso, subject, body, files = ''] = rec.split('\x1f');
    const pages = [];
    for (const f of files.split('\n')) {
      const m = f.trim().match(/^src\/pages\/lesson\/(\d\d)\/(\d)\.astro$/);
      if (m) pages.push({ day: Number(m[1]), period: Number(m[2]) });
    }
    pages.sort((a, b) => a.day - b.day || a.period - b.period);
    // 기록 서버(Apps Script)의 스크립트를 고친 커밋: 새 판으로 바꿔 새 버전으로 배포해야 동작한다("기록 서버 교체" 표시).
    const server = files.split('\n').some((f) => /^backend\/(Code|Forms)\.gs$/.test(f.trim()));
    return { short, full, iso, ...kst(iso), weekday: WEEKDAY.format(new Date(iso)), subject: subject.trim(), body: bodyLines(body), pages, server };
  });
  try { partial = git(['rev-parse', '--is-shallow-repository']).trim() === 'true'; } catch { /* 옛 git */ }
  try {
    const m = git(['remote', 'get-url', 'origin']).trim().match(/github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?$/);
    if (m) repo = `https://github.com/${m[1]}`;
  } catch { /* 원격 저장소가 없다 */ }
} catch {
  partial = true; // git 기록을 읽지 못했다
}

// 가장 새 것이 앞. 번호는 오래된 것부터 1.
export const versions = list.map((v, i) => ({ ...v, no: list.length - i, url: repo ? `${repo}/commit/${v.full}` : '' }));
export const versionsPartial = partial;
export const latest = versions[0] || null;
export const builtAt = kst(new Date().toISOString());

/** 날짜별 묶음 [{ date, weekday, items: [...] }], 새 날짜가 앞. */
export const versionDays = [];
for (const v of versions) {
  const last = versionDays[versionDays.length - 1];
  if (last && last.date === v.date) last.items.push(v);
  else versionDays.push({ date: v.date, weekday: v.weekday, items: [v] });
}
