// 차시 끝 "더 해 보기"의 내용(정보). 학생이 차시마다 스스로 고른다 [사용자 2026-12-17].
// - 기본 다지기: 구문 카드(설명 + 예시 코드 + 바로 풀어 보는 작은 연습). 코드 문제 옆 "구문 도움말" 단추도 이 차시의 카드를 연다.
// - 심화 도전: 수업 내용을 넓히는 과제 하나. 학생이 사이트에 글·코드로 내면 기록 서버의 "심화제출" 시트에 쌓인다.
// 내용은 Claude 초안 → 선생님 검토(2026-12-17). 카드의 연습은 채점 문항 수(questions.json)에 들어가지 않는다.
//
// SYNTAX[id] = { title, body(HTML 조금), code, q, answer(여러 답은 |), explain }
// PAGE_SYNTAX[쪽] = [카드 id…]   CHALLENGE[쪽] = { title, task(HTML), starter?(코드), check(교사용 볼 점) }

// 심화 도전 입력 칸 위의 안내(과목마다 실행 환경이 달라서 여기에 둔다)
export const CH_NOTE = '코랩에서 실행해 본 코드와 결과를 붙여 넣어도 돼요.';

export const SYNTAX = {
  'var': {
    title: '변수에 값 넣기: =',
    body: '<code>=</code>는 "같다"가 아니라 <b>오른쪽 값을 왼쪽 이름에 넣는다</b>는 뜻이에요. 새 값을 넣으면 전의 값은 사라져요.',
    code: '점수 = 70\n점수 = 점수 + 5   # 오른쪽을 먼저 계산(75)한 뒤 다시 넣는다\nprint(점수)',
    q: '위 코드를 실행하면 무엇이 출력될까요?', answer: '75',
    explain: '오른쪽 점수 + 5 를 먼저 계산하면 75, 그 값을 점수에 다시 넣어요.',
  },
  'arith': {
    title: '산술 연산자: /, //, %, **',
    body: '<code>/</code> 나누기(결과는 실수), <code>//</code> 몫, <code>%</code> 나머지, <code>**</code> 거듭제곱이에요.',
    code: 'print(7 / 2)    # 3.5\nprint(7 // 2)   # 3\nprint(7 % 2)    # 1\nprint(2 ** 3)   # 8',
    q: 'print(17 % 5) 의 출력은?', answer: '2',
    explain: '17을 5로 나누면 몫 3, 나머지 2예요.',
  },
  'compare': {
    title: '비교 연산자와 불(True / False)',
    body: '<code>==</code> 같다, <code>!=</code> 다르다, <code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code>. 결과는 <code>True</code>나 <code>False</code>예요. <code>=</code>(넣기)와 <code>==</code>(비교)를 헷갈리지 않아요.',
    code: 'a = 5\nprint(a == 5)        # True\nprint(a != 5)        # False\nprint(a > 3 and a < 10)   # True',
    q: 'a = 5 일 때 print(a > 7 or a == 5) 의 출력은?', answer: 'True',
    explain: 'or 는 둘 가운데 하나만 참이어도 참이에요. a == 5 가 참이에요.',
  },
  'str-index': {
    title: '문자열 인덱싱과 슬라이싱',
    body: '글자의 번호는 <b>0부터</b> 세요. <code>s[i]</code>는 i번 글자, <code>s[a:b]</code>는 a번부터 <b>b번 앞까지</b>예요. <code>s[-1]</code>은 마지막 글자예요.',
    code: 's = "python"\nprint(s[0])     # p\nprint(s[1:4])   # yth\nprint(s[-1])    # n',
    q: 's = "computer" 일 때 print(s[2:5]) 의 출력은?', answer: 'mpu',
    explain: '2번 m, 3번 p, 4번 u 까지예요. 5번(t)은 들어가지 않아요.',
  },
  'convert': {
    title: '형 변환: int(), float(), str()',
    body: '문자열 "3"과 숫자 3은 달라요. 계산하려면 <code>int()</code>나 <code>float()</code>로, 글자와 이어 붙이려면 <code>str()</code>로 바꿔요.',
    code: '나이 = "17"\nprint(int(나이) + 1)          # 18\nprint("내년에 " + str(18) + "살")',
    q: 'print("3" + "4") 의 출력은?', answer: '34',
    explain: '둘 다 문자열이라 더하기가 아니라 이어 붙이기가 돼요.',
  },
  'io': {
    title: 'input()과 print()',
    body: '<code>input()</code>은 키보드로 받은 것을 <b>언제나 문자열</b>로 돌려줘요. 숫자로 계산하려면 <code>int(input())</code>처럼 바꿔요. <code>print()</code>는 쉼표로 여러 값을 띄어 출력해요.',
    code: '거리 = float(input("거리(km): "))\n시간 = float(input("시간(시간): "))\nprint("평균 속력", 거리 / 시간, "km/h")',
    q: 'x = input() 에 5 를 넣고 print(x * 2) 를 하면 무엇이 출력될까요?', answer: '55',
    explain: 'x 는 문자열 "5"라서 * 2 는 두 번 이어 붙이기가 돼요.',
  },
  'file': {
    title: '파일 열기·쓰기·읽기·닫기',
    body: '<code>open(이름, "w")</code> 쓰기(새로 만듦), <code>"a"</code> 이어 쓰기, <code>"r"</code> 읽기. 다 쓰면 <code>close()</code>로 닫아요. <code>readline()</code>은 한 줄씩, 끝에 닿으면 빈 문자열을 돌려줘요.',
    code: 'f = open("기록.txt", "w")\nf.write("사과\\n")\nf.write("배\\n")\nf.close()\n\nf = open("기록.txt", "r")\nprint(f.readline().strip())   # 사과\nf.close()',
    q: '파일 끝에 덧붙여 쓰려면 open()의 두 번째 값에 무엇을 넣을까요?', answer: 'a|"a"|\'a\'',
    explain: '"w"는 파일을 새로 만들어 전의 내용이 지워지고, "a"는 뒤에 이어 써요.',
  },
  'while': {
    title: 'while: 조건이 참인 동안',
    body: '<code>while 조건:</code> 아래 들여 쓴 줄을 조건이 참인 동안 되풀이해요. 조건이 언젠가 거짓이 되도록 값을 바꾸지 않으면 끝나지 않아요.',
    code: 'n = 1\nwhile n <= 3:\n    print(n)\n    n = n + 1   # 이 줄이 없으면 끝나지 않는다',
    q: 'n = 10 에서 시작해 while n > 0: 안에서 n = n - 3 을 하면 반복은 몇 번 돌까요?', answer: '4|4번',
    explain: 'n 이 10, 7, 4, 1 일 때 네 번 돌고, -2 가 되면 멈춰요.',
  },
  'list': {
    title: '리스트 만들기와 인덱스',
    body: '<code>[값, 값, …]</code>로 만들고, <code>리스트[i]</code>로 꺼내거나 바꿔요. 번호는 0부터, 개수는 <code>len()</code>. 없는 번호를 쓰면 <code>IndexError</code>가 나요.',
    code: '점수 = [80, 95, 70]\nprint(점수[1])      # 95\n점수[2] = 75\nprint(len(점수))    # 3\n점수.append(60)     # 맨 뒤에 더하기',
    q: 'a = [4, 8, 15, 16] 일 때 print(a[len(a) - 1]) 의 출력은?', answer: '16',
    explain: 'len(a) 는 4, 마지막 번호는 3 이라 a[3] = 16 이에요.',
  },
  'list2d': {
    title: '2차원 리스트: [행][열]',
    body: '리스트 안에 리스트를 넣으면 표가 돼요. <code>표[행][열]</code>로 꺼내요. 앞이 줄(행), 뒤가 칸(열)이에요.',
    code: '표 = [[5, 8, 2],\n     [7, 3, 9]]\nprint(표[1][2])    # 9  (1번 줄, 2번 칸)\nprint(len(표), len(표[0]))   # 2 3',
    q: '표 = [[1, 2], [3, 4], [5, 6]] 일 때 print(표[2][0]) 의 출력은?', answer: '5',
    explain: '2번 줄은 [5, 6], 그 가운데 0번 칸은 5예요.',
  },
  'list3d': {
    title: '3차원 리스트: [면][행][열]',
    body: '2차원 표가 여러 장 겹친 것이에요. <code>자료[면][행][열]</code> 순서로 꺼내요. 아파트의 동·층·호처럼 생각해요.',
    code: '기록 = [[[1, 2], [3, 4]],\n        [[5, 6], [7, 8]]]\nprint(기록[1][0][1])   # 6',
    q: '위 기록에서 print(기록[0][1][0]) 의 출력은?', answer: '3',
    explain: '0번 면 [[1, 2], [3, 4]] → 1번 행 [3, 4] → 0번 열 3이에요.',
  },
  'if': {
    title: 'if, elif, else',
    body: '위에서부터 차례로 조건을 보고, <b>처음 참인 곳 하나만</b> 실행해요. 조건 뒤의 <code>:</code>와 들여쓰기를 빠뜨리지 않아요.',
    code: '점수 = 85\nif 점수 >= 90:\n    print("A")\nelif 점수 >= 80:\n    print("B")\nelse:\n    print("C")',
    q: '위 코드에서 점수 = 90 이면 무엇이 출력될까요?', answer: 'A',
    explain: '첫 조건 90 >= 90 이 참이라 A만 출력하고 나머지는 보지 않아요.',
  },
  'for-range': {
    title: 'for와 range()',
    body: '<code>range(n)</code>은 0부터 n-1까지, <code>range(a, b)</code>는 a부터 b-1까지, <code>range(a, b, c)</code>는 c씩 건너뛰어요. 끝 수는 들어가지 않아요.',
    code: 'for i in range(3):\n    print(i)        # 0 1 2\nfor i in range(2, 10, 3):\n    print(i)        # 2 5 8',
    q: 'list(range(1, 6)) 에 들어 있는 수는 몇 개일까요?', answer: '5|5개',
    explain: '1, 2, 3, 4, 5 다섯 개예요. 6은 들어가지 않아요.',
  },
  'nested': {
    title: '반복 안의 반복',
    body: '바깥 반복이 한 번 돌 때마다 안쪽 반복이 <b>처음부터 끝까지</b> 다 돌아요. 2차원 리스트를 다 살필 때 바깥은 행, 안쪽은 열을 돌려요.',
    code: '표 = [[1, 2, 3], [4, 5, 6]]\n합 = 0\nfor 행 in range(len(표)):\n    for 열 in range(len(표[행])):\n        합 = 합 + 표[행][열]\nprint(합)    # 21',
    q: 'for i in range(3): 안에 for j in range(4): print("*") 이 있으면 *는 몇 번 출력될까요?', answer: '12|12번',
    explain: '바깥 3번 × 안쪽 4번 = 12번이에요.',
  },
  'swap': {
    title: '두 값 맞바꾸기',
    body: '<code>a = b</code>를 하는 순간 a에 있던 값이 사라져요. 먼저 <b>임시 변수</b>에 옮겨 두고 바꿔요. 파이썬은 <code>a, b = b, a</code>로도 써요.',
    code: 'a, b = 5, 9\n임시저장 = a\na = b\nb = 임시저장\nprint(a, b)    # 9 5',
    q: '카드 = [3, 1, 2] 에서 카드[0]과 카드[1]을 맞바꾸면 카드는? (예: [1, 2, 3] 꼴로)', answer: '[1, 3, 2]|[1,3,2]',
    explain: '0번(3)과 1번(1)이 자리를 바꿔 [1, 3, 2]가 돼요.',
  },
  'ord-chr': {
    title: 'ord(), chr()와 % 로 돌리기',
    body: '<code>ord("a")</code>는 글자의 번호(97), <code>chr(97)</code>은 번호의 글자("a")예요. z 다음이 a로 돌아오게 하려면 0~25로 바꾼 뒤 <code>% 26</code>을 해요.',
    code: '글자 = "y"\n번호 = (ord(글자) - 97 + 3) % 26 + 97\nprint(chr(번호))    # b',
    q: 'chr(ord("a") + 2) 의 결과 글자는?', answer: 'c|"c"',
    explain: 'a(97)에 2를 더하면 99, 99번 글자는 c예요.',
  },
  'split': {
    title: 'split()과 strip(): 한 줄 조각내기',
    body: '<code>"사과,3".split(",")</code>은 <code>["사과", "3"]</code>처럼 나눈 조각의 리스트를 줘요. 파일에서 읽은 줄 끝의 줄바꿈은 <code>strip()</code>으로 떼요. 조각은 문자열이니 계산하려면 바꿔요.',
    code: '줄 = "민수,82,90\\n"\n조각 = 줄.strip().split(",")\nprint(조각)              # [\'민수\', \'82\', \'90\']\nprint(int(조각[1]) + 1)  # 83',
    q: '"10 20 30".split() 의 결과 리스트에는 조각이 몇 개일까요?', answer: '3|3개',
    explain: '구분 기호를 주지 않으면 빈칸으로 나눠요. "10", "20", "30" 세 조각이에요.',
  },
  'class': {
    title: 'class, 인스턴스, self',
    body: '<code>class</code>는 설계도, 그걸로 만든 하나하나가 인스턴스예요. 클래스 안의 함수는 첫 자리에 <code>self</code>(그 인스턴스 자신)를 받아요. <code>인스턴스.함수()</code>로 불러요.',
    code: 'class 강아지:\n    def 짖기(self):\n        print("멍멍")\n\n초코 = 강아지()   # 인스턴스 만들기\n초코.짖기()       # 멍멍',
    q: '위 코드에서 인스턴스의 이름은 무엇일까요?', answer: '초코',
    explain: '강아지는 클래스(설계도), 초코는 그것으로 만든 인스턴스예요.',
  },
  'init': {
    title: '__init__()과 self.속성',
    body: '<code>__init__()</code>은 인스턴스를 만들 때 저절로 실행돼요. <code>self.이름 = 값</code>으로 그 인스턴스만의 속성을 만들어요. 밑줄은 앞뒤로 두 개씩이에요.',
    code: 'class 자전거:\n    def __init__(self, 색):\n        self.색 = 색\n        self.거리 = 0\n    def 달리기(self, km):\n        self.거리 = self.거리 + km\n\na = 자전거("파랑")\na.달리기(3)\nprint(a.색, a.거리)    # 파랑 3',
    q: '위 코드에 b = 자전거("빨강") 을 더하고 print(b.거리) 를 하면?', answer: '0',
    explain: 'b 는 따로 만든 인스턴스라 거리가 0에서 시작해요. a 가 달린 거리는 b 와 상관없어요.',
  },
};

export const PAGE_SYNTAX = {
  d15p1: ['var', 'arith', 'compare'],
  d15p2: ['str-index', 'compare', 'convert'],
  d16p1: ['io', 'convert'],
  d16p2: ['file', 'while'],
  d17p1: ['list', 'list2d'],
  d17p2: ['list2d', 'list3d', 'nested'],
  d18p1: ['if', 'for-range', 'while'],
  d18p2: ['nested', 'for-range', 'list'],
  d18p3: ['str-index', 'ord-chr', 'arith'],
  d18p4: ['swap', 'nested', 'list2d'],
  d19p1: ['class'],
  d19p2: ['init', 'class'],
  d20p1: ['split', 'file', 'list2d'],
  d20p2: ['nested', 'arith', 'list'],
  d20p3: ['class', 'init'],
};

export const CHALLENGE = {
  d15p1: {
    title: '거스름돈 계산기',
    task: '물건값과 낸 돈을 변수에 넣고, 거스름돈을 <b>1000원·500원·100원짜리가 몇 개씩</b> 필요한지 출력하는 코드를 만들어요. <code>//</code>(몫)와 <code>%</code>(나머지)를 써요.',
    starter: '물건값 = 3700\n낸돈 = 10000\n거스름 = 낸돈 - 물건값\n# 여기에 이어서',
    check: '// 와 % 로 큰 단위부터 나누는가, 남은 금액을 다음 단위로 넘기는가',
  },
  d15p2: {
    title: '생년월일 문자열로 생일 알려 주기',
    task: '"080315"처럼 6글자로 된 생년월일 문자열에서 슬라이싱으로 연·월·일을 골라내, <code>"3월 15일생"</code>처럼 출력해요. 월 앞의 0은 <code>int()</code>로 바꿔 없애요. 생일이 여름(6~8월)이면 <code>True</code>를 출력하는 비교 식도 더해요.',
    starter: '생일 = "080315"',
    check: '슬라이싱 범위, int() 로 앞의 0 없애기, and 로 범위 비교',
  },
  d16p1: {
    title: '용돈 기입장 한 줄',
    task: '항목 이름, 단가, 개수를 <code>input()</code>으로 받아 <code>"떡볶이 2개 7000원"</code>처럼 출력하는 프로그램을 만들어요. 입력 → 처리 → 출력을 주석으로 나눠 적어요.',
    check: 'input() 을 int() 로 바꾸는가, 입력·처리·출력이 나뉘었는가',
  },
  d16p2: {
    title: '오늘의 한 줄 일기장',
    task: '<code>input()</code>으로 받은 한 줄을 "일기.txt"에 <b>이어 쓰고</b>("a"), 다시 파일을 열어 <code>while</code>과 <code>readline()</code>으로 지금까지 쓴 줄을 번호를 붙여 모두 출력해요.',
    check: '"a" 모드, 파일 닫기, readline() 이 빈 문자열일 때 끝내기',
  },
  d17p1: {
    title: '우리 반 자리 배치표',
    task: '3줄 × 4칸 자리 배치를 2차원 리스트로 만들고, 학생 두 명의 자리를 맞바꾼 뒤 표 모양으로 출력해요. 없는 자리 번호를 넣으면 어떤 오류가 나는지도 적어요.',
    starter: '자리 = [["가", "나", "다", "라"],\n        ["마", "바", "사", "아"],\n        ["자", "차", "카", "타"]]',
    check: '[행][열] 인덱스, 값 바꾸기, IndexError 설명',
  },
  d17p2: {
    title: '일주일 운동 기록 분석',
    task: '2명 × 7일 × (걷기 분, 달리기 분) 기록을 3차원 리스트로 만들고, 사람마다 일주일 운동 시간의 합과 가장 많이 운동한 요일을 출력해요.',
    check: '[사람][요일][종목] 순서, 중첩 반복으로 합계, 최댓값 위치',
  },
  d18p1: {
    title: '업다운 숫자 맞히기 업그레이드',
    task: '수업의 숫자 맞히기에 기능 두 가지를 더해요: ① 기회를 7번으로 제한하고 남은 기회를 알려 주기 ② 정답과의 차이가 5 이하이면 "아주 가까워요"를 출력하기.',
    check: 'while 또는 for 로 횟수 제한, if/elif 순서, abs() 나 비교 두 개로 차이 계산',
  },
  d18p2: {
    title: '이진 탐색의 비교 횟수 실험',
    task: '1부터 1000까지 정렬된 리스트에서 순차 탐색과 이진 탐색으로 각각 777을 찾을 때 비교 횟수를 세어 출력해요. 찾는 수를 바꿔 가며 세 번 실험하고, 어떤 차이가 있는지 한두 문장으로 적어요.',
    check: '비교 횟수를 세는 변수 위치, 이진 탐색의 처음·끝 갱신, 결과 해석',
  },
  d18p3: {
    title: '대문자와 빈칸도 다루는 암호기',
    task: '수업의 암호화 프로그램을 고쳐, 대문자는 대문자끼리(A~Z) 밀고, 빈칸과 숫자는 그대로 두게 만들어요. "Hello World 2027"을 거리 3으로 암호화하고 다시 풀어 원래 문장이 나오는지 보여요.',
    check: '대문자·소문자를 나눠 65/97 기준으로 % 26, 그 밖의 글자는 그대로, 복호화는 거리 빼기',
  },
  d18p4: {
    title: '이름과 점수를 함께 정렬하기',
    task: '이름 리스트와 점수 리스트가 따로 있을 때, 선택 정렬로 <b>점수가 높은 차례</b>로 정렬하면서 이름도 같은 자리로 맞바꿔 "1등 나래 95점"처럼 출력해요. <code>sort()</code>는 쓰지 않아요.',
    starter: '이름 = ["가람", "나래", "다온", "라온"]\n점수 = [72, 95, 64, 88]',
    check: '내림차순 비교 방향, 점수와 이름을 함께 맞바꾸기, 등수 출력',
  },
  d19p1: {
    title: '나만의 게임 캐릭터 클래스',
    task: '게임 캐릭터를 속성(이름, 체력)과 기능(공격하기, 회복하기)으로 나눠 표로 적고, 기능 두 개를 가진 클래스를 만들어 인스턴스 두 개로 실행해 보여요.',
    check: '속성·기능 구분, self 를 첫 매개변수로, 인스턴스.함수() 호출',
  },
  d19p2: {
    title: '은행 계좌 클래스',
    task: '<code>__init__()</code>에서 주인 이름과 잔액(처음 0)을 정하는 계좌 클래스를 만들고, 입금·출금 함수를 더해요. 잔액보다 많이 꺼내려 하면 "잔액이 모자라요"를 출력해요. 계좌 두 개를 만들어 서로 영향을 주지 않는 것을 보여요.',
    check: '__init__ 에서 self.잔액 = 0, 출금 때 조건 검사, 인스턴스마다 따로 바뀌는 값',
  },
  d20p1: {
    title: '다른 파일도 읽어 보기',
    task: '쉼표 대신 빈칸으로 나뉜 데이터 파일(예: "민수 82 90")도 읽을 수 있게, 구분 기호를 변수 하나로 바꿔 쓰는 함수 <code>읽기(파일이름, 구분)</code>을 만들어요. 빈 줄이 섞여 있어도 오류가 나지 않게 해요.',
    check: 'split(구분), strip(), 빈 줄 건너뛰기, 2차원 리스트로 돌려주기',
  },
  d20p2: {
    title: '최빈값과 범위도 구하기',
    task: '수업에서 만든 통계 프로그램에 <b>최빈값</b>(가장 많이 나온 값)과 <b>범위</b>(최댓값 − 최솟값)를 구하는 기능을 더하고, 이 두 값이 데이터의 무엇을 알려 주는지 한 문장씩 적어요.',
    check: '도수 세기를 다시 써서 최빈값, max/min 또는 반복으로 범위, 의미 설명',
  },
  d20p3: {
    title: '새 데이터로 시험표 만들기',
    task: '내 통계 클래스를 시험할 데이터 3가지(값이 하나뿐, 모두 같은 값, 짝수 개)를 만들어 돌려 보고, 예상한 값과 실제 값을 표로 적어요. 틀린 곳이 있으면 어떻게 고쳤는지 적어요.',
    check: '경계 경우를 골랐는가, 예상값을 먼저 적었는가, 고친 내용',
  },
};
