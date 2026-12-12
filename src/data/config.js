// 사이트 전체 설정.

// ★ 학기. 1학기 반과 2학기 반이 같은 사이트를 쓴다. 2학기가 시작되면 이 값만 '2027-2' 로 바꿔 다시 배포한다.
// 기록에는 학교 이름 뒤에 학기가 붙어("세마고 2027-1") 구글 시트의 "학교" 열로 학기를 가를 수 있다.
export const TERM = '2027-1';

// 채점 기록을 받는 주소(Google Apps Script 웹 앱 URL, .../exec 로 끝난다).
// 비워 두면 기록은 학생 기기에만 남고 교사용 모니터링 화면에는 나타나지 않는다.
// ★ 이 과목용 구글 시트를 새로 만들어 그 주소를 넣는다(다른 과목의 주소를 쓰면 기록이 섞인다).
// 설치 방법: info-site/backend/설치 안내.md
// import.meta.env 는 Astro(Vite)에서만 있다. node 로 바로 불러올 때(backend/build-forms.mjs)는 없으므로 ?. 로 받는다.
export const TRACK_URL = import.meta.env?.PUBLIC_TRACK_URL || 'https://script.google.com/macros/s/AKfycbzOBx_elRgkfk5M_GC4f7jPFLDy15hfI-ZsW3syNZiw9ziyQzkkr5TjtY2DbWc5Y4pv/exec';

// 학교(+학기). 한 곳뿐이면 접속 화면에서 학교를 묻지 않고 학번만 받는다.
// backend/Code.gs 의 SCHOOLS 에는 두 학기의 값('세마고 2027-1', '세마고 2027-2')이 모두 들어 있어야 한다.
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
