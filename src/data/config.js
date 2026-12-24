// 사이트 전체 설정.

// ★ 학기. 1학기 반과 2학기 반이 같은 사이트를 쓴다. 학기는 날짜로 저절로 정해진다(다시 배포하지 않아도 된다).
//   3월~7월 → 그해의 1학기 / 8월~12월 → 그해의 2학기 / 1월 → 지난해의 2학기 / 2월 → 다가오는 1학기(준비 기간)
//   2027학년도가 시작되기 전(2027년 1월까지)에는 준비를 위해 '2027-1'로 둔다.
// 기록에는 학교 이름 뒤에 학기가 붙어("세마고 2027-1") 구글 시트의 "학교" 열로 학기를 가를 수 있다.
// 브라우저에서는 쪽을 열 때의 날짜로, 빌드할 때는 빌드한 날짜로 계산된다. 빌드할 때 들어간 글(학기 이름, 평가 시기)은
// scripts/sched.js 가 쪽을 열 때 지금 학기의 것으로 바꿔 쓴다.
export function termOf(d = new Date()) {
  const m = d.getMonth() + 1;
  let year = d.getFullYear(), sem = 1;
  if (m >= 8) sem = 2;
  else if (m === 1) { year -= 1; sem = 2; }
  if (year < 2027) { year = 2027; sem = 1; }
  return `${year}-${sem}`;
}
// 교사용 쪽에서는 위쪽 막대의 '학기' 고르기(또는 주소 끝의 ?term=2027-2)로 다른 학기를 볼 수 있다.
// 고른 학기는 이 탭(sessionStorage 'info:term')에 기억되어 교사용 쪽을 옮겨 다녀도 그대로다. '자동'을 고르면 날짜를 따른다.
// 학생 쪽은 언제나 날짜를 따른다. 머리(Base.astro)의 스크립트가 같은 규칙으로 html[data-term]을 먼저 정해 둔다.
export const TERM_KEY = 'info:term';
export const isTerm = (t) => /^\d{4}-[12]$/.test(t || '');
function pickTerm() {
  try {
    if (typeof document !== 'undefined' && isTerm(document.documentElement.dataset.term)) return document.documentElement.dataset.term;
    if (typeof location !== 'undefined' && (/\/teacher\//.test(location.pathname) || localStorage.getItem('info:teacher') === '1')) {
      const q = /\/teacher\//.test(location.pathname) ? new URLSearchParams(location.search).get('term') : '';
      if (isTerm(q)) return q;
      const s = sessionStorage.getItem(TERM_KEY);
      if (isTerm(s)) return s;
    }
  } catch { /* 무시 */ }
  return termOf();
}
export const TERM = pickTerm();
export const termLabel = (term = TERM) => `${term.slice(0, 4)}학년도 ${term.slice(5)}학기`;

// 채점 기록을 받는 주소(Google Apps Script 웹 앱 URL, .../exec 로 끝난다).
// 비워 두면 기록은 학생 기기에만 남고 교사용 모니터링 화면에는 나타나지 않는다.
// ★ 이 과목용 구글 시트를 새로 만들어 그 주소를 넣는다(다른 과목의 주소를 쓰면 기록이 섞인다).
// 설치 방법: info-site/backend/설치 안내.md
// import.meta.env 는 Astro(Vite)에서만 있다. node 로 바로 불러올 때(backend/build-forms.mjs)는 없으므로 ?. 로 받는다.
export const TRACK_URL = import.meta.env?.PUBLIC_TRACK_URL || 'https://script.google.com/macros/s/AKfycbzOBx_elRgkfk5M_GC4f7jPFLDy15hfI-ZsW3syNZiw9ziyQzkkr5TjtY2DbWc5Y4pv/exec';

// 학교(+학기). 한 곳뿐이면 접속 화면에서 학교를 묻지 않고 학번만 받는다.
// backend/Code.gs 의 SCHOOLS 에는 두 학기의 값('세마고 2027-1', '세마고 2027-2')이 모두 들어 있어야 한다.
// 2028학년도에도 쓰려면 Code.gs 의 SCHOOLS 에 '세마고 2028-1', '세마고 2028-2'를 더해 다시 배포한다.
export const SCHOOLS = [`세마고 ${TERM}`];

// 학번 형식(숫자 5자리). backend/Code.gs 의 SID_PATTERN 과 같아야 한다.
export const SID_PATTERN = /^\d{5}$/;

// 수행평가 안내 공개는 교사용 쪽의 "공개 / 비공개" 버튼으로 정한다.
// 아래 날짜는 버튼을 한 번도 누르지 않았거나 기록 서버에 닿지 못할 때만 쓰는 예비 값이다(한국 시간).
// '' 로 비워 두면 공개하지 않는다.
// 주의: 날짜 전에도 쪽의 원본(소스 보기)에는 내용이 들어 있다. 문항이나 채점 기준은 절대 넣지 않는다.
export const ASSESS_OPEN = {
  1: '',
  2: '',
  3: '',
};
