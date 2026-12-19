import { ActionLink, EmptyState } from '../components/ui.jsx';
export default function NotFound() {
  return <EmptyState title="404 · 페이지를 찾을 수 없습니다." description="주소가 잘못되었거나 이동된 페이지입니다." action={<ActionLink to="/">홈으로 돌아가기</ActionLink>} />;
}
