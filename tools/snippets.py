"""수업 쪽의 "한 줄씩 실행해 보기"에 쓰는 코드 조각. make_traces.py 가 읽어 src/data/traces.json 을 만든다.
 - 변수 이름(한글)과 들여쓰기(2칸)는 교과서 방식을 따른다.
 - expect: 실행 결과가 이것과 다르면 만들 때 멈춘다(수업 쪽에 적은 결과와 실제 결과가 어긋나지 않게).
 - error_ok: 일부러 오류가 나는 코드(오류 메시지를 읽는 연습용).
 - 수행평가·정기시험의 문항과 같은 값이 되지 않게 한다."""

SNIPPETS = {
    # ---------------- Ⅲ-02-1 자료형 ----------------
    't15_var': dict(code='''
x = 3
print(x)
x = x + 4
y = x * 2
x = y - x
print(x, y)
''', expect='3\n7 14'),
    't15_time': dict(code='''
초 = 200
분 = 초 // 60
남은초 = 초 % 60
print(분, "분", 남은초, "초")
''', expect='3 분 20 초'),
    't15_type': dict(code='''
a = 200
b = 1.5
c = "홍길동"
d = True
print(type(a), type(b))
print(type(c), type(d))
''', expect="<class 'int'> <class 'float'>\n<class 'str'> <class 'bool'>"),
    't15_str': dict(code='''
s = "information"
print(s[0], s[2:5])
t = s[0:4] + "!" * 3
print(t, len(t))
''', expect='i for\ninfo!!! 7'),
    't15_bool': dict(code='''
나이 = 17
회원 = True
할인 = 나이 < 19 and 회원
print(할인, not 할인)
print(나이 >= 19 or 회원)
''', expect='True False\nTrue'),
    't15_conv': dict(code='''
a = "25"
b = 4
print(a * b)
print(int(a) * b)
print(a + str(b))
print(int(3.9), float("0.5") + 1)
''', expect='25252525\n100\n254\n3 1.5'),
    't15_err': dict(code='''
온도 = 36.5
print("체온은 " + 온도 + "도")
''', error_ok=True),
    't15_fix': dict(code='''
온도 = 36.5
print("체온은 " + str(온도) + "도")
''', expect='체온은 36.5도'),
    't15_book': dict(code='''
이름 = "김세마"
빌린책 = 3
연체일 = 0
한도 = 5
남은권수 = 한도 - 빌린책
대출가능 = 남은권수 > 0 and 연체일 == 0
print(이름[0] + "**님")
print("남은 권수: " + str(남은권수) + "권")
print("대출 가능: ", 대출가능)
''', expect='김**님\n남은 권수: 2권\n대출 가능:  True'),

    # ---------------- Ⅲ-02-2 표준 입출력과 파일 입출력 ----------------
    't16_hello': dict(code='''
이름 = input("너의 이름은? ")
print(이름 + "님 반가워요!")
''', inputs=['담비'], expect='너의 이름은? 담비\n담비님 반가워요!'),
    't16_err': dict(code='''
가격 = input("가격: ")
개수 = input("개수: ")
print(가격 * 개수)
''', inputs=['1500', '3'], error_ok=True),
    't16_fix': dict(code='''
가격 = int(input("가격: "))
개수 = int(input("개수: "))
print("합계: " + str(가격 * 개수) + "원")
''', inputs=['1500', '3'], expect='가격: 1500\n개수: 3\n합계: 4500원'),
    't16_speed': dict(code='''
거리 = float(input("달린 거리(km): "))
시간 = float(input("걸린 시간(시간): "))
속력 = 거리 / 시간
print("평균 속력: " + str(속력) + "km/h")
print("소수 첫째 자리까지: " + str(int(속력 * 10) / 10))
''', inputs=['10.5', '1.2'], expect='달린 거리(km): 10.5\n걸린 시간(시간): 1.2\n평균 속력: 8.75km/h\n소수 첫째 자리까지: 8.7'),
    't16_file': dict(code='''
f = open("메모.txt", "w")
f.write("첫째 줄\\n")
f.write("둘째 줄")
f.close()
f = open("메모.txt", "r")
내용 = f.read()
print(내용)
f.close()
''', expect='첫째 줄\n둘째 줄'),
    't16_while': dict(code='''
i = 1
합 = 0
while i <= 4:
  합 = 합 + i
  i = i + 1
print(합)
''', expect='10'),
    't16_read': dict(code='''
f = open("걸음.txt", "r")
합 = 0
개수 = 0
줄 = f.readline()
while 줄:
  합 = 합 + int(줄)
  개수 = 개수 + 1
  줄 = f.readline()
f.close()
print("평균: " + str(합 / 개수) + "걸음")
''', files={'걸음.txt': '6200\n8100\n7400\n5900\n'}, expect='평균: 6900.0걸음'),

    # ---------------- Ⅲ-02-3 다차원 데이터 ----------------
    't17_list': dict(code='''
점수 = [70, 85, 90]
print(점수[0], 점수[2])
표 = [[1, 2, 3],
      [4, 5, 6]]
print(표[1][0], 표[0][2])
표[0][0] = 9
print(표)
print(len(표), len(표[0]))
''', expect='70 90\n4 3\n[[9, 2, 3], [4, 5, 6]]\n2 3'),
    't17_time': dict(code='''
시간표 = [["국어", "수학", "정보"],
          ["영어", "정보", "체육"],
          ["과학", "국어", "수학"]]
요일 = int(input("요일(1~3): "))
교시 = int(input("교시(1~3): "))
print(시간표[요일 - 1][교시 - 1])
''', inputs=['2', '3'], expect='요일(1~3): 2\n교시(1~3): 3\n체육'),
    't17_3d': dict(code='''
학교 = [[[3, 5], [4, 2]],
        [[1, 6], [7, 8]]]
print(학교[1][0][1])
print(학교[0][1])
print(len(학교), len(학교[0]), len(학교[0][0]))
''', expect='6\n[4, 2]\n2 2 2'),
    't17_err': dict(code='''
줄 = [10, 20, 30]
print(줄[2])
print(줄[3])
''', error_ok=True),
    't17_sum': dict(code='''
독서 = [[3, 5, 2],
        [4, 1, 6]]
첫째합 = 독서[0][0] + 독서[0][1] + 독서[0][2]
둘째합 = 독서[1][0] + 독서[1][1] + 독서[1][2]
print(첫째합, 둘째합, 첫째합 + 둘째합)
''', expect='10 11 21'),

    # ---------------- Ⅲ-02-4 제어 구조의 응용 ----------------
    't18_grade': dict(code='''
x = int(input("점수: "))
if x >= 80:
  print("A등급")
elif x >= 60:
  print("B등급")
elif x >= 40:
  print("C등급")
else:
  print("D등급")
print("끝")
''', inputs=['72'], expect='점수: 72\nB등급\n끝'),
    't18_for': dict(code='''
합 = 0
for i in range(1, 6):
  합 = 합 + i
print(합)
for 글자 in "정보":
  print(글자)
''', expect='15\n정\n보'),
    't18_mult': dict(code='''
개수 = 0
for i in range(1, 20):
  if i % 6 == 0:
    print(i)
    개수 = 개수 + 1
print("모두", 개수, "개")
''', expect='6\n12\n18\n모두 3 개'),
    't18_updown': dict(code='''
정답 = 37
횟수 = 0
추측 = 0
while 추측 != 정답:
  추측 = int(input("1~100: "))
  횟수 = 횟수 + 1
  if 추측 < 정답:
    print("더 큰 수예요")
  elif 추측 > 정답:
    print("더 작은 수예요")
print(횟수, "번 만에 맞혔어요")
''', inputs=['50', '25', '37'], expect='1~100: 50\n더 작은 수예요\n1~100: 25\n더 큰 수예요\n1~100: 37\n3 번 만에 맞혔어요'),
    't18_gugu': dict(code='''
for i in range(2, 4):
  x = ""
  for j in range(1, 5):
    x = x + str(i * j) + " "
  print(x)
''', expect='2 4 6 8 \n3 6 9 12 '),
    't18_max': dict(code='''
기온 = [24.5, 26.0, 25.5, 27.5, 26.0]
최댓값 = 기온[0]
위치 = 0
for 일 in range(1, len(기온)):
  if 최댓값 < 기온[일]:
    최댓값 = 기온[일]
    위치 = 일
print("최고 기온:", 최댓값)
print(위치 + 1, "일째")
''', expect='최고 기온: 27.5\n4 일째'),
    't18_seq': dict(code='''
카드 = [14, 3, 27, 9, 21]
목표 = int(input("찾으려는 카드는? "))
번호 = -1
for i in range(len(카드)):
  if 카드[i] == 목표:
    번호 = i
    break
print(번호)
''', inputs=['9'], expect='찾으려는 카드는? 9\n3'),
    't18_bin': dict(code='''
카드 = [4, 9, 15, 20, 28, 33, 41, 47, 52]
목표 = int(input("찾으려는 카드는? "))
번호 = -1
횟수 = 0
좌 = 0
우 = len(카드) - 1
while 좌 <= 우:
  중간 = (좌 + 우) // 2
  횟수 = 횟수 + 1
  if 카드[중간] == 목표:
    번호 = 중간
    break
  elif 카드[중간] < 목표:
    좌 = 중간 + 1
  else:
    우 = 중간 - 1
print(번호, 횟수)
''', inputs=['33'], expect='찾으려는 카드는? 33\n5 3'),
    't18_ord': dict(code='''
print(ord("a"), ord("z"))
print(chr(100))
x = ord("y") - 97
print(x, (x + 5) % 26)
print(chr((x + 5) % 26 + 97))
''', expect='97 122\nd\n24 3\nd'),
    't18_rle': dict(code='''
압축전 = input("압축하려는 문자열: ")
압축후 = ""
글자수 = 1
이전문자 = 압축전[0]
for 현재문자 in 압축전[1:]:
  if 현재문자 == 이전문자:
    글자수 = 글자수 + 1
  else:
    압축후 = 압축후 + 이전문자 + str(글자수)
    글자수 = 1
    이전문자 = 현재문자
압축후 = 압축후 + 이전문자 + str(글자수)
print(압축후)
''', inputs=['wwwwbbwwwwww'], expect='압축하려는 문자열: wwwwbbwwwwww\nw4b2w6'),
    't18_unrle': dict(code='''
해제전 = input("압축 해제할 문자열: ")
해제후 = ""
i = 0
while i < len(해제전):
  문자 = 해제전[i]
  글자수 = int(해제전[i+1])
  j = 0
  while j < 글자수:
    해제후 = 해제후 + 문자
    j = j + 1
  i = i + 2
print(해제후)
''', inputs=['x3y1z2'], expect='압축 해제할 문자열: x3y1z2\nxxxyzz'),
    't18_caesar': dict(code='''
평문 = input("평문: ")
암호문 = ""
거리 = 5
for 문자 in 평문:
  변환문자 = (ord(문자) - 97 + 거리) % 26 + 97
  암호문 = 암호문 + chr(변환문자)
print("암호문:", 암호문)
''', inputs=['python'], expect='평문: python\n암호문: udymts'),
    't18_swap': dict(code='''
a = 5
b = 9
a = b
b = a
print(a, b)
a = 5
b = 9
임시저장 = a
a = b
b = 임시저장
print(a, b)
''', expect='9 9\n9 5'),
    't18_select': dict(code='''
카드 = [31, 12, 45, 8, 20]
for i in range(0, len(카드)):
  최솟값 = 카드[i]
  k = i
  for j in range(i+1, len(카드)):
    if 카드[j] < 최솟값:
      최솟값 = 카드[j]
      k = j
  임시저장 = 카드[i]
  카드[i] = 카드[k]
  카드[k] = 임시저장
print("정렬 후:", 카드)
''', expect='정렬 후: [8, 12, 20, 31, 45]'),
    't18_2dsum': dict(code='''
대출 = [[12, 7, 9, 9],
        [8, 14, 6, 11],
        [10, 10, 16, 5]]
합 = 0
for 반 in range(len(대출)):
  for 주 in range(len(대출[반])):
    합 = 합 + 대출[반][주]
print("합:", 합)
print("평균:", 합 / (3 * 4))
''', expect='합: 117\n평균: 9.75'),
    't18_2dmax': dict(code='''
대출 = [[12, 7, 9, 9],
        [8, 14, 6, 11],
        [10, 10, 16, 5]]
최댓값 = 대출[0][0]
최댓값_반 = 0
최댓값_주 = 0
for 반 in range(len(대출)):
  for 주 in range(len(대출[반])):
    if 대출[반][주] > 최댓값:
      최댓값 = 대출[반][주]
      최댓값_반 = 반
      최댓값_주 = 주
print(str(최댓값_반 + 1) + "반 " + str(최댓값_주 + 1) + "주")
print(str(최댓값) + "권")
''', expect='3반 3주\n16권'),

    # ---------------- Ⅲ-02-5 클래스와 인스턴스 ----------------
    't19_func': dict(code='''
def add(a, b):
  return a + b
print(add(3, 5))
def 인사(이름):
  print(이름 + "님, 안녕하세요.")
인사("세마")
x = add(10, add(1, 2))
print(x)
''', expect='8\n세마님, 안녕하세요.\n13'),
    't19_bike': dict(code='''
class 자전거:
  색상 = "빨간색"
  속력 = 10
  def 달리기(self):
    print(self.색상 + " 자전거가 " + str(self.속력) + "km/h로 달립니다.")
  def 가속하기(self, 가속):
    print(str(가속) + "km/h만큼 가속합니다.")
    self.속력 = self.속력 + 가속
자전거1 = 자전거()
자전거2 = 자전거()
자전거1.달리기()
자전거1.가속하기(2)
자전거1.달리기()
자전거2.달리기()
''', expect='빨간색 자전거가 10km/h로 달립니다.\n2km/h만큼 가속합니다.\n빨간색 자전거가 12km/h로 달립니다.\n빨간색 자전거가 10km/h로 달립니다.'),
    't19_err': dict(code='''
class 자전거:
  속력 = 10
  def 달리기():
    print("달립니다.")
자전거1 = 자전거()
자전거1.달리기()
''', error_ok=True),
    't19_init': dict(code='''
class 자전거:
  def __init__(self, 색상, 속력):
    self.색상 = 색상
    self.속력 = 속력
  def 달리기(self):
    print(self.색상 + " 자전거가 " + str(self.속력) + "km/h로 달립니다.")
자전거1 = 자전거("빨간색", 10)
자전거2 = 자전거("파란색", 15)
자전거1.달리기()
자전거2.달리기()
자전거2.속력 = 20
print(자전거1.속력, 자전거2.속력)
''', expect='빨간색 자전거가 10km/h로 달립니다.\n파란색 자전거가 15km/h로 달립니다.\n10 20'),
    't19_cust': dict(code='''
class 고객:
  def __init__(self, 이름):
    self.이름 = 이름
    self.적립금 = 0
  def 판매(self, 가격):
    self.적립금 = self.적립금 + 가격 * 0.05
  def 적립금_출력(self):
    print(self.이름 + "님의 현재 포인트:", self.적립금)
고객1 = 고객("가람")
고객1.판매(20000)
고객2 = 고객("나래")
고객2.판매(8000)
고객2.판매(4000)
고객1.적립금_출력()
고객2.적립금_출력()
''', expect='가람님의 현재 포인트: 1000.0\n나래님의 현재 포인트: 600.0'),
    't19_pets': dict(code='''
class 반려동물:
  def __init__(self, 이름):
    self.이름 = 이름
    self.친밀도 = 0
  def 쓰다듬기(self):
    self.친밀도 = self.친밀도 + 5
    print(self.이름 + "를 쓰다듬습니다. 친밀도 + 5")
가 = 반려동물("초코")
나 = 반려동물("해피")
가.쓰다듬기()
나.쓰다듬기()
가.쓰다듬기()
print(가.친밀도, 나.친밀도)
''', expect='초코를 쓰다듬습니다. 친밀도 + 5\n해피를 쓰다듬습니다. 친밀도 + 5\n초코를 쓰다듬습니다. 친밀도 + 5\n10 5'),

    # ---------------- 프로젝트 04 통계 정보 프로그램 ----------------
    't20_split': dict(code='''
내용 = "18 21 47\\n"
조각 = 내용.split()
print(조각)
print(len(조각), 조각[0] + 조각[1])
print(int(조각[0]) + int(조각[1]))
''', expect="['18', '21', '47']\n3 1821\n39"),
    't20_read': dict(code='''
f = open("방문객.txt", "r")
행 = int(f.readline())
변량 = [0] * 행
for i in range(행):
  내용 = f.readline()
  조각 = 내용.split()
  변량[i] = [0] * len(조각)
  for j in range(len(조각)):
    변량[i][j] = int(조각[j])
f.close()
print(변량)
''', files={'방문객.txt': '2\n18 21 47\n104 95 38\n'}, expect='[[18, 21, 47], [104, 95, 38]]'),
    't20_freq': dict(code='''
변량 = [[18, 21, 47], [104, 95, 38]]
계급의_크기 = 40
도수 = [0] * 3
for i in range(len(변량)):
  for j in range(len(변량[i])):
    k = 변량[i][j] // 계급의_크기
    도수[k] = 도수[k] + 1
print(도수)
''', expect='[3, 1, 2]'),
    't20_var': dict(code='''
변량 = [[2, 4, 4], [4, 5, 5], [7, 9]]
총합 = 0
개수 = 0
for i in range(len(변량)):
  for j in range(len(변량[i])):
    총합 = 총합 + 변량[i][j]
    개수 = 개수 + 1
평균 = 총합 / 개수
제곱합 = 0
for i in range(len(변량)):
  for j in range(len(변량[i])):
    편차 = 변량[i][j] - 평균
    제곱합 = 제곱합 + 편차 * 편차
분산 = 제곱합 / 개수
print(평균, 분산, 분산 ** (1/2))
''', expect='5.0 4.0 2.0'),
    't20_median': dict(code='''
데이터 = [18, 21, 38, 47, 95, 104]
개수 = len(데이터)
if 개수 % 2 == 1:
  중앙값 = 데이터[(개수 - 1) // 2]
else:
  x = 데이터[(개수 - 1) // 2] + 데이터[개수 // 2]
  중앙값 = x / 2
print(중앙값)
''', expect='42.5'),
    't20_class': dict(code='''
class 통계정보:
  def __init__(self, 변량):
    self.변량 = 변량
    self.개수 = 0
    self.총합 = 0
    for i in range(len(변량)):
      for j in range(len(변량[i])):
        self.총합 = self.총합 + 변량[i][j]
        self.개수 = self.개수 + 1
  def 평균(self):
    return self.총합 / self.개수
평일 = 통계정보([[18, 21], [24, 19]])
주말 = 통계정보([[104, 126], [131, 117]])
print(평일.평균(), 주말.평균())
''', expect='20.5 119.5'),
}
