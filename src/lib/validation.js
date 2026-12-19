export const categories = ['HTML · CSS', 'JavaScript', 'React', 'Python', 'Git · GitHub', '기타'];
export const statuses = ['계획', '진행 중', '완료'];
export const initialValues = { title: '', category: 'React', status: '계획', content: '' };

export function validateItem(values) {
  const errors = {};
  const title = values.title.trim();
  const content = values.content.trim();
  if (!title) errors.title = '제목을 입력해 주세요.';
  else if (title.length > 80) errors.title = '제목은 80자 이내로 입력해 주세요.';
  if (!content) errors.content = '학습 내용을 입력해 주세요.';
  else if (content.length > 1000) errors.content = '학습 내용은 1,000자 이내로 입력해 주세요.';
  if (!categories.includes(values.category)) errors.category = '분류를 선택해 주세요.';
  if (!statuses.includes(values.status)) errors.status = '상태를 선택해 주세요.';
  return errors;
}

export function normalizeItem(values) {
  return { title: values.title.trim(), content: values.content.trim(), category: values.category, status: values.status };
}
