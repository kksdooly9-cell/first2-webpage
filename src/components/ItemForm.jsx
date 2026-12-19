import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, statuses, initialValues, normalizeItem, validateItem } from '../lib/validation.js';
import { Button, Field, StatusBadge } from './ui.jsx';
import { errorMessage } from '../lib/supabase.js';

export default function ItemForm({ item, onSave, cancelTo, submitLabel }) {
  const [values, setValues] = useState(item ? { title: item.title, content: item.content, category: item.category, status: item.status } : initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [requestError, setRequestError] = useState('');
  const change = event => {
    const { name, value } = event.target;
    setValues(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: undefined }));
    setRequestError('');
  };
  async function submit(event) {
    event.preventDefault();
    const validation = validateItem(values);
    setErrors(validation);
    if (Object.keys(validation).length) {
      document.getElementById(Object.keys(validation)[0])?.focus();
      return;
    }
    setRequestError('');
    setSubmitting(true);
    try { await onSave(normalizeItem(values)); }
    catch (error) { setRequestError(errorMessage(error)); }
    finally { setSubmitting(false); }
  }
  const attrs = name => ({ id: name, name, value: values[name], onChange: change, disabled: submitting, 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${name}-error` : undefined });
  return <div className="form-layout">
    <form className="card form-card" onSubmit={submit} noValidate>
      <Field label="제목 *" name="title" error={errors.title} hint={`${values.title.length}/80자`}>
        <input {...attrs('title')} placeholder="예: React 상태 관리 연습" required />
      </Field>
      <div className="form-grid">
        <Field label="학습 분야" name="category" error={errors.category}><select {...attrs('category')}>{categories.map(category => <option key={category}>{category}</option>)}</select></Field>
        <Field label="진행 상태" name="status" error={errors.status}><select {...attrs('status')}>{statuses.map(status => <option key={status}>{status}</option>)}</select></Field>
      </div>
      <Field label="학습 내용 *" name="content" error={errors.content} hint={`${values.content.length}/1,000자`}>
        <textarea {...attrs('content')} placeholder="오늘 배운 것, 어려웠던 점, 다음에 해볼 것을 기록해 보세요." rows="8" required />
      </Field>
      {requestError && <p className="inline-error" role="alert">저장 실패: {requestError}</p>}
      <div className="form-actions"><Link className="button button--secondary" to={cancelTo}>취소</Link><Button type="submit" disabled={submitting}>{submitting ? '저장 중…' : submitLabel}</Button></div>
    </form>
    <aside className="card preview">
      <p className="eyebrow">실시간 미리보기</p><div className="item-top"><span className="category">{values.category}</span><StatusBadge status={values.status} /></div>
      <h2>{values.title.trim() || '아직 제목이 없습니다'}</h2><p className="preview-content">{values.content.trim() || '작성한 학습 내용이 여기에 표시됩니다.'}</p>
      <p className="preview-note">입력값이 변경될 때 React 상태와 미리보기가 함께 바뀝니다.</p>
    </aside>
  </div>;
}
