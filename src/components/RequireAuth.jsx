import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { ActionLink, EmptyState, Loading } from './ui.jsx';

export function SetupNotice() {
  return <EmptyState title="Supabase 연결이 필요합니다." description="원격 데이터 저장소를 연결하면 기록을 등록하고 관리할 수 있습니다. README의 설정 절차를 진행해 주세요." action={<ActionLink to="/guide" variant="secondary">연결 안내 보기</ActionLink>} />;
}
export default function RequireAuth() {
  const { user, loading, configured } = useAuth();
  const { pathname } = useLocation();
  if (!configured) return <SetupNotice />;
  if (loading) return <Loading message="로그인 상태를 확인하고 있습니다…" />;
  if (!user) return <Navigate to="/login" state={{ from: pathname }} replace />;
  return <Outlet />;
}
