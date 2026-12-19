import { useMemo, useState } from 'react';
import { useItems } from '../hooks/useItems.js';
import { categories, statuses } from '../lib/validation.js';
import { ActionLink, Button, EmptyState, ErrorState, Loading, PageHeading } from '../components/ui.jsx';
import { ItemCard } from '../components/ItemCard.jsx';

export default function Items() {
  const { data, loading, error, retry } = useItems();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('전체');
  const [status, setStatus] = useState('전체');
  const filtered = useMemo(() => (data || []).filter(item =>
    (status === '전체' || item.status === status) && (category === '전체' || item.category === category) &&
    (item.title + ' ' + item.content).toLowerCase().includes(search.trim().toLowerCase())
  ), [data, search, status, category]);
  return <>
    <PageHeading eyebrow="MY STUDY LOG" title="학습 기록" description="나의 배움과 진행 과정을 정리합니다." action={<ActionLink to="/items/new">+ 새 기록</ActionLink>} />
    {loading ? <Loading /> : error ? <ErrorState error={error} onRetry={retry} /> : <>
      <div className="stats-grid"><div className="stat"><span>전체 기록</span><strong>{data.length}</strong></div><div className="stat"><span>진행 중</span><strong>{data.filter(x => x.status === '진행 중').length}</strong></div><div className="stat"><span>완료</span><strong>{data.filter(x => x.status === '완료').length}</strong></div></div>
      <div className="filters"><label className="search-label">검색<input placeholder="제목 또는 학습 내용" value={search} onChange={e => setSearch(e.target.value)} /></label><label>분야<select value={category} onChange={e => setCategory(e.target.value)}>{['전체', ...categories].map(x => <option key={x}>{x}</option>)}</select></label><label>상태<select value={status} onChange={e => setStatus(e.target.value)}>{['전체', ...statuses].map(x => <option key={x}>{x}</option>)}</select></label></div>
      <p className="result-count" aria-live="polite">총 {filtered.length}개의 기록</p>
      {!data.length ? <EmptyState description="첫 번째 학습 기록을 만들어 보세요." action={<ActionLink to="/items/new">+ 첫 기록 작성</ActionLink>} /> : !filtered.length ? <EmptyState title="검색 결과가 없습니다." description="검색어와 필터를 변경해 주세요." action={<Button variant="secondary" onClick={() => { setSearch(''); setStatus('전체'); setCategory('전체'); }}>필터 초기화</Button>} /> : <div className="item-grid">{filtered.map(item => <ItemCard item={item} key={item.id} />)}</div>}
    </>}
  </>;
}
