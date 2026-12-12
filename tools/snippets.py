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
}
