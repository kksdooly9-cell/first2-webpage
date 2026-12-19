import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useItemDetail } from '../hooks/useItems.js';
import { deleteItem } from '../lib/items.js';
import { useNotice } from '../context/NoticeContext.jsx';
import { ActionLink, Button, Card, EmptyState, ErrorState, Loading, StatusBadge } from '../components/ui.jsx';
import { formatDate } from '../components/ItemCard.jsx';

export default function ItemDetail() {
  const { id } = useParams();
  const { data, loading, error, retry } = useItemDetail(id);
  const [confirm, setConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const navigate = useNavigate();
  const notice = useNotice();
  async function remove() {
    setDeleting(true); setDeleteError(null);
    try {
      await deleteItem(id);
      notice('학습 기록이 삭제되었습니다.');
      navigate('/items', { replace: true });
    } catch (error) { setDeleteError(error); setDeleting(false); }
  }
  if (loading) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={retry} />;
  if (!data) return <EmptyState title="학습 기록을 찾을 수 없습니다." description="삭제되었거나 접근할 수 없는 기록입니다." action={<ActionLink to="/items">목록으로</ActionLink>} />;
  return <>
    <div className="breadcrumbs"><ActionLink to="/items" variant="text">← 기록 목록</ActionLink></div>
    <Card className="detail-card"><div className="item-top"><span className="category">{data.category}</span><StatusBadge status={data.status} /></div><h1>{data.title}</h1><p className="muted detail-date">작성 {formatDate(data.created_at)} · 최근 수정 {formatDate(data.updated_at)}</p><hr /><h2>학습 내용</h2><p className="detail-content">{data.content}</p><div className="detail-actions"><Button variant="danger" onClick={() => setConfirm(true)} disabled={deleting || confirm}>삭제</Button><ActionLink to={`/items/${id}/edit`}>수정하기</ActionLink></div></Card>
    {confirm && <div className="card confirm-panel" role="alert"><h2>이 기록을 삭제할까요?</h2><p>삭제한 기록은 되돌릴 수 없습니다.</p>{deleteError && <ErrorState error={deleteError} title="삭제에 실패했습니다." />}<div className="form-actions"><Button variant="secondary" onClick={() => { setConfirm(false); setDeleteError(null); }} disabled={deleting}>취소</Button><Button variant="danger" onClick={remove} disabled={deleting}>{deleting ? '삭제 중…' : '삭제 확인'}</Button></div></div>}
  </>;
}
