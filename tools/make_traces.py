"""수업 쪽의 "한 줄씩 실행해 보기"(TraceSim)에 쓸 실행 기록을 만든다.
사용: info-site 폴더에서  python tools/make_traces.py
읽는 것: tools/snippets.py 의 SNIPPETS  →  쓰는 것: src/data/traces.json

코드를 실제 파이썬으로 한 줄씩 실행하면서 "곧 실행할 줄, 그때의 변수, 그때까지의 출력"을 적는다.
그래서 화면에 보이는 변수와 출력은 손으로 적은 것이 아니라 실제 실행 결과다.
수업 쪽의 코드를 고치면 이 스크립트를 다시 돌린다."""
import sys, os, io, json, tempfile, builtins, types
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from snippets import SNIPPETS

MAX_STEPS = 400
NAME = '<수업 코드>'


def show(v, depth=0):
    """변수의 값을 화면에 보일 글로 바꾼다."""
    if isinstance(v, bool) or v is None or isinstance(v, (int, str)): return repr(v)
    if isinstance(v, float): return repr(v)
    if isinstance(v, (list, tuple)):
        body = ', '.join(show(x, depth + 1) for x in v)
        return f'[{body}]' if isinstance(v, list) else f'({body})'
    if isinstance(v, dict): return '{' + ', '.join(f'{show(k)}: {show(x, depth + 1)}' for k, x in v.items()) + '}'
    if hasattr(v, '__dict__') and not isinstance(v, (type, types.ModuleType, types.FunctionType)) and type(v).__module__ in ('__main__', 'builtins', None, '수업'):
        both = {k: x for k, x in vars(type(v)).items() if not k.startswith('_') and not callable(x)}   # 클래스에 적은 속성도 보인다
        both.update(vars(v))
        attrs = ', '.join(f'{k}={show(x, depth + 1)}' for k, x in both.items())
        return f'{type(v).__name__}({attrs})'
    return None


def kind(v):
    if hasattr(v, '__dict__') and not isinstance(v, (type, types.ModuleType, types.FunctionType)): return type(v).__name__
    return type(v).__name__


def snapshot(frame):
    out = []
    for k, v in frame.f_locals.items():
        if k.startswith('__') or k == 'input' or k == 'open': continue
        if isinstance(v, (types.ModuleType, types.FunctionType, type, types.BuiltinFunctionType, io.IOBase)): continue
        s = show(v)
        if s is None: continue
        out.append([k, s, kind(v)])
    return out


def run(code, inputs=(), files=None):
    steps = []; out = io.StringIO(); it = iter(inputs)
    def fake_input(prompt=''):
        try: v = next(it)
        except StopIteration: raise RuntimeError('입력이 모자라요')
        out.write(str(prompt) + str(v) + '\n'); return str(v)
    def tracer(frame, event, arg):
        if frame.f_code.co_filename != NAME: return tracer
        if event == 'line':
            if len(steps) >= MAX_STEPS: raise RuntimeError('단계가 너무 많아요')
            where = '' if frame.f_code.co_name == '<module>' else frame.f_code.co_name
            steps.append({'line': frame.f_lineno, 'vars': snapshot(frame), 'out': out.getvalue(), 'where': where})
        return tracer
    old_cwd = os.getcwd(); tmp = tempfile.mkdtemp(); os.chdir(tmp)
    for name, content in (files or {}).items(): io.open(name, 'w', encoding='utf-8').write(content)
    env = {'__name__': '__main__', 'input': fake_input, 'open': lambda f, m='r', **kw: io.open(f, m, encoding='utf-8')}
    old_out = sys.stdout; err = ''
    try:
        sys.stdout = out; sys.settrace(tracer)
        try: exec(compile(code, NAME, 'exec'), env)
        except Exception as e:                       # 오류가 나는 코드도 수업에서 쓴다(오류 메시지를 읽는 연습)
            err = f'{type(e).__name__}: {e}'
        finally: sys.settrace(None)
    finally:
        sys.stdout = old_out; os.chdir(old_cwd)
    final = [[k, show(v), kind(v)] for k, v in env.items() if not k.startswith('__') and k not in ('input', 'open')
             and not isinstance(v, (types.ModuleType, types.FunctionType, type, types.BuiltinFunctionType, io.IOBase)) and show(v) is not None]
    steps.append({'line': 0, 'vars': final, 'out': out.getvalue() + (('\n' if out.getvalue() and not out.getvalue().endswith('\n') else '') + err if err else ''), 'where': '', 'end': True, 'err': err})
    return steps


def main():
    res = {}
    for key, s in SNIPPETS.items():
        code = s['code'].strip('\n')
        steps = run(code, s.get('inputs', ()), s.get('files'))
        if 'expect' in s:
            got = steps[-1]['out'].rstrip('\n')
            assert got == s['expect'].rstrip('\n'), f'{key}: 예상한 출력과 달라요\n--- 예상\n{s["expect"]}\n--- 실제\n{got}'
        if not s.get('error_ok'): assert not steps[-1]['err'], f'{key}: {steps[-1]["err"]}'
        res[key] = {'code': code.split('\n'), 'steps': steps, 'inputs': list(s.get('inputs', ())), 'files': s.get('files', {})}
        print(f'{key}: {len(steps)}단계' + (f' (오류: {steps[-1]["err"]})' if steps[-1]['err'] else ''))
    dst = os.path.join(HERE, '..', 'src', 'data', 'traces.json')
    json.dump(res, io.open(dst, 'w', encoding='utf-8'), ensure_ascii=False)
    print('→', os.path.normpath(dst), f'({os.path.getsize(dst) // 1024}KB)')


if __name__ == '__main__':
    main()
