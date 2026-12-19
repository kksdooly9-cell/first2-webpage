import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useNotice } from '../context/NoticeContext.jsx';
import { createItem, updateItem } from '../lib/items.js';
import { useItemDetail } from '../hooks/useItems.js';
import ItemForm from '../components/ItemForm.jsx';
import { ActionLink, EmptyState, ErrorState, Loading, PageHeading } from '../components/ui.jsx';

export function NewItem() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const notice = useNotice();
  async function save(values) {
    const item = await createItem(values, user.id);
    notice('새 학습 기록이 저장되었습니다.');
    navigate(`/items/${item.id}`);
  }
  return <><PageHeading eyebrow="NEW RECORD" title="새 학습 기록" description="오늘 배운 것을 나만의 기록으로 남겨 보세요." /><ItemForm onSave={save} cancelTo="/items" submitLabel="기록 저장" /></>;
}
export function EditItem() {
  const { id } = useParams();
  const { data, loading, error, retry } = useItemDetail(id);
  const navigate = useNavigate();
  const notice = useNotice();
  async function save(values) {
    await updateItem(id, values);
    notice('학습 기록이 수정되었습니다.');
    navigate(`/items/${id}`, { replace: true });
  }
  if (loading) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={retry} />;
  if (!data) return <EmptyState title="수정할 기록이 없습니다." action={<ActionLink to="/items">목록으로</ActionLink>} />;
  return <><PageHeading eyebrow="EDIT RECORD" title="학습 기록 수정" description="변경된 내용을 저장해 주세요." /><ItemForm key={data.id} item={data} onSave={save} cancelTo={`/items/${id}`} submitLabel="수정 저장" /></>;
}
