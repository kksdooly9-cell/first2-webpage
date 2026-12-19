"""Run against Vite with test-only environment variables; no real Supabase is contacted."""
import base64
import datetime as dt
import json
import time
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright, expect

BASE = 'http://127.0.0.1:5173'
USER_ID = '00000000-0000-4000-8000-000000000001'
ITEM_ID = '00000000-0000-4000-8000-000000000002'
stamp = dt.datetime.now(dt.timezone.utc).isoformat()
user = {'id': USER_ID, 'aud':'authenticated', 'role':'authenticated', 'is_anonymous':True,
        'app_metadata':{'provider':'anonymous'},'user_metadata':{},'created_at':stamp}
def b64(obj):
    return base64.urlsafe_b64encode(json.dumps(obj).encode()).decode().rstrip('=')
token = b64({'alg':'HS256','typ':'JWT'}) + '.' + b64({'sub':USER_ID,'role':'authenticated','exp':int(time.time())+3600,'is_anonymous':True}) + '.test'
session = {'access_token':token,'refresh_token':'test','expires_in':3600,'token_type':'bearer','user':user}
items = []
fail_next = {'get':True,'post':True}
def mock(route):
    request = route.request
    parsed = urlparse(request.url)
    headers = {'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'GET, POST, PATCH, DELETE, OPTIONS'}
    def respond(data, status=200):
        route.fulfill(status=status, headers=headers, json=data)
    if request.method == 'OPTIONS':
        return route.fulfill(status=204, headers=headers)
    if parsed.path.endswith('/auth/v1/signup'):
        return respond(session)
    if parsed.path.endswith('/auth/v1/user'):
        return respond(user)
    if parsed.path.endswith('/auth/v1/logout'):
        return route.fulfill(status=204, headers=headers)
    if not parsed.path.endswith('/rest/v1/study_items'):
        return respond({'message':'Unexpected path'},404)
    q = parse_qs(parsed.query)
    method = request.method
    if method == 'GET' and 'id' not in q and fail_next['get']:
        return respond({'message':'모의 네트워크 오류','code':'MOCK'},400)
    if method == 'POST' and fail_next['post']:
        fail_next['post'] = False
        return respond({'message':'모의 저장 실패','code':'MOCK'},500)
    if method == 'POST':
        obj = {**request.post_data_json,'id':ITEM_ID,'created_at':stamp,'updated_at':stamp}
        items.append(obj)
        return respond(obj,201)
    found = next((x for x in items if 'id' in q and q['id'][0] == 'eq.' + x['id']),None)
    if method == 'PATCH':
        found.update(request.post_data_json)
        return respond(found)
    if method == 'DELETE':
        items.remove(found)
        return respond({'id':found['id']})
    if method == 'GET':
        time.sleep(.25)
        if 'id' in q:
            result = [found] if found else []
            if 'application/vnd.pgrst.object+json' in request.headers.get('accept',''):
                return respond(found) if found else respond({'message':'not found','code':'PGRST116','details':'The result contains 0 rows'},406)
            return respond(result)
        return respond(items)
    return respond({'message':'Unexpected method'},405)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=__import__('os').environ.get('CHROME_PATH'), args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':1280,'height':900})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('https://mission-test.supabase.co/**', mock)
    page.goto(BASE)
    expect(page.get_by_role('heading', name='작은 배움을 모아, 큰 성장으로.')).to_be_visible()
    page.screenshot(animations='disabled', path='logs/home-desktop.png')
    page.get_by_role('link',name='학습 시작하기 →').click()
    page.get_by_role('button',name='게스트로 시작하기').click()
    expect(page.get_by_text('요청에 실패했습니다.',exact=True)).to_be_visible(timeout=10000)
    fail_next['get'] = False
    page.get_by_role('button',name='다시 시도').click()
    expect(page.get_by_text('표시할 데이터가 없습니다.',exact=True)).to_be_visible()
    print('PASS: 홈, 인증 보호, 게스트 로그인, 조회 오류/재시도, 빈 상태')
    page.get_by_role('link',name='+ 첫 기록 작성').click()
    page.get_by_role('button',name='기록 저장').click()
    expect(page.get_by_text('제목을 입력해 주세요.')).to_be_visible()
    expect(page.get_by_text('학습 내용을 입력해 주세요.')).to_be_visible()
    page.locator('#title').fill('React 상태 학습')
    page.locator('#content').fill('폼과 이벤트를 연습했습니다.')
    page.locator('#status').select_option('진행 중')
    expect(page.locator('.preview').get_by_text('React 상태 학습')).to_be_visible()
    page.screenshot(animations='disabled', path='logs/form-desktop.png')
    page.get_by_role('button',name='기록 저장').click()
    expect(page.get_by_text('저장 실패: 모의 저장 실패')).to_be_visible()
    page.get_by_role('button',name='기록 저장').click()
    expect(page.locator('.detail-card h1')).to_have_text('React 상태 학습')
    expect(page.get_by_text('새 학습 기록이 저장되었습니다.')).to_be_visible()
    print('PASS: 폼 필수 검증, 실시간 미리보기, POST 오류/재시도, 등록/상세/알림')
    page.get_by_role('link',name='수정하기').click()
    page.locator('#title').fill('React 상태 학습 완료')
    page.locator('#status').select_option('완료')
    page.get_by_role('button',name='수정 저장').click()
    expect(page.locator('.detail-card h1')).to_have_text('React 상태 학습 완료')
    page.wait_for_timeout(350)
    page.screenshot(animations='disabled', path='logs/detail-desktop.png')
    page.get_by_role('link',name='← 기록 목록').click()
    expect(page.get_by_role('heading',name='React 상태 학습 완료')).to_be_visible()
    expect(page.get_by_role('heading',name='학습 기록',exact=True)).to_be_visible()
    expect(page.get_by_role('textbox',name='검색')).to_be_visible()
    page.screenshot(animations='disabled', path='logs/list-desktop.png')
    page.get_by_role('textbox',name='검색').fill('없는 검색어')
    expect(page.get_by_text('검색 결과가 없습니다.')).to_be_visible()
    page.get_by_role('button',name='필터 초기화').click()
    expect(page.get_by_role('heading',name='React 상태 학습 완료')).to_be_visible()
    page.get_by_role('combobox',name='상태').select_option('계획')
    expect(page.get_by_text('검색 결과가 없습니다.')).to_be_visible()
    page.get_by_role('combobox',name='상태').select_option('완료')
    expect(page.get_by_role('heading',name='React 상태 학습 완료')).to_be_visible()
    print('PASS: 수정, 목록 갱신, 검색/상태 필터, 빈 검색 결과')
    page.get_by_role('link',name='React 상태 학습 완료 상세 보기').click()
    page.get_by_role('button',name='삭제',exact=True).click()
    page.get_by_role('button',name='취소').click()
    expect(page.get_by_role('heading',name='React 상태 학습 완료')).to_be_visible()
    page.get_by_role('button',name='삭제',exact=True).click()
    page.get_by_role('button',name='삭제 확인').click()
    expect(page.get_by_text('표시할 데이터가 없습니다.',exact=True)).to_be_visible()
    assert len(items) == 0
    page.goto(BASE+'/#/unknown')
    expect(page.get_by_text('404 · 페이지를 찾을 수 없습니다.')).to_be_visible()
    page.goto(BASE+'/#/guide')
    expect(page.get_by_role('heading',name='사용 안내')).to_be_visible()
    page.goto(BASE+'/#/profile')
    expect(page.get_by_role('heading',name='내 계정')).to_be_visible()
    page.on('dialog', lambda dialog: dialog.accept())
    page.get_by_role('button',name='로그아웃').click()
    expect(page.get_by_role('heading',name='로그인')).to_be_visible()
    page.goto(BASE+'/#/items')
    expect(page.get_by_role('heading',name='로그인')).to_be_visible()
    print('PASS: 삭제 취소/확인, 빈 상태, 404, 안내, 계정, 로그아웃 및 보호 라우트')
    page.set_viewport_size({'width':390,'height':844})
    page.goto(BASE)
    expect(page.get_by_role('heading', name='작은 배움을 모아, 큰 성장으로.')).to_be_visible()
    assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
    page.screenshot(animations='disabled', path='logs/home-mobile.png',full_page=True)
    assert not errors, errors
    print('PASS: 모바일 가로 넘침 없음, 브라우저 JS 예외 없음')
    browser.close()
