import test from 'node:test';
import assert from 'node:assert/strict';
import { initialValues, normalizeItem, validateItem } from '../src/lib/validation.js';

const valid = { ...initialValues, title: 'React 연습', content: '컴포넌트를 만들었다.' };
test('유효한 입력', () => assert.deepEqual(validateItem(valid), {}));
test('제목/내용 공백 검증', () => {
  const errors = validateItem({ ...valid, title: ' ', content: ' ' });
  assert.ok(errors.title); assert.ok(errors.content);
});
test('글자 수 제한', () => {
  const errors = validateItem({ ...valid, title: '가'.repeat(81), content: '가'.repeat(1001) });
  assert.ok(errors.title); assert.ok(errors.content);
});
test('필터 분류/상태 검증', () => {
  const errors = validateItem({ ...valid, category: 'invalid', status: 'invalid' });
  assert.ok(errors.category); assert.ok(errors.status);
});
test('공백 정리 및 추가 입력 제외', () => {
  assert.deepEqual(normalizeItem({ ...valid, title: ' 제목 ', content: ' 내용 ', user_id: 'bad' }), { ...initialValues, title: '제목', content: '내용' });
});
