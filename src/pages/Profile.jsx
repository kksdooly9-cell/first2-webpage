import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useNotice } from '../context/NoticeContext.jsx';
import { supabase, errorMessage } from '../lib/supabase.js';
import { Button, Card, PageHeading } from '../components/ui.jsx';
export default function Profile() {
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const notice = useNotice();
  async function logout() {
    if (user.is_anonymous && !window.confirm('게스트 로그아웃 후에는 기존 기록에 다시 접근하기 어려울 수 있습니다. 계속할까요?')) return;
    setBusy(true); setError('');
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      notice('로그아웃되었습니다.'); navigate('/login', { replace: true });
    } catch (error) { setError(errorMessage(error)); setBusy(false); }
  }
  return <><PageHeading title="내 계정" description="현재 로그인 상태를 확인합니다." /><Card className="account-card"><h2>{user.is_anonymous ? '게스트 계정' : '이메일 계정'}</h2><p>{user.email || '익명 사용자'}</p><p className="muted">학습 기록은 로그인한 사용자만 조회하고 수정할 수 있습니다.</p>{error && <p role="alert" className="inline-error">{error}</p>}<Button variant="secondary" onClick={logout} disabled={busy}>{busy ? '로그아웃 중…' : '로그아웃'}</Button></Card></>;
}
