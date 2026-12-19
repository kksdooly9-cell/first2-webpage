import { Link } from 'react-router-dom';
import { Card, StatusBadge } from './ui.jsx';
export function formatDate(value) {
  return value ? new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium' }).format(new Date(value)) : '날짜 없음';
}
export function ItemCard({ item }) {
  return <Card className="item-card">
    <div className="item-top"><span className="category">{item.category}</span><StatusBadge status={item.status} /></div>
    <h2><Link to={`/items/${item.id}`}>{item.title}</Link></h2>
    <p className="item-excerpt">{item.content}</p>
    <div className="item-bottom"><time dateTime={item.created_at}>{formatDate(item.created_at)}</time><Link to={`/items/${item.id}`} aria-label={`${item.title} 상세 보기`}>상세 보기 →</Link></div>
  </Card>;
}
