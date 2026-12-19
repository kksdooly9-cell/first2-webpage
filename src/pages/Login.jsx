import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useNotice } from '../context/NoticeContext.jsx';
import { supabase, errorMessage } from '../lib/supabase.js';
import { SetupNotice } from '../components/RequireAuth.jsx';
import { Button, Field, Loading, PageHeading } from '../components/ui.jsx';

export default function Login() {
  const { user, loading, configured } = useAuth();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const notice = useNotice();
  const destination = location.state?.from?.startsWith('/items') ? location.state.from : '/items';
  async function authenticate(kind) {
    setError(''); setMessage('');
    if (kind !== 'guest' && (!email.trim() || !password || password.length < 6)) { setError('이메일과 6자 이상의 비밀번호를 입력해 주세요.'); return; }
    setBusy(true);
    try {
      const { data, error } = kind === 'guest' ? await supabase.auth.signInAnonymously() :
        kind === 'signup' ? await supabase.auth.signUp({ email: email.trim(), password }) :
          await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
      if (data.session) { notice('로그인되었습니다.'); navigate(destination, { replace: true }); }
      else setMessage('가입 확인 이메일을 확인한 후 로그인해 주세요.');
    } catch (error) { setError(errorMessage(error)); }
    finally { setBusy(false); }
  }
  if (!configured) return <><PageHeading title="로그인" description="내 학습 기록을 안전하게 관리하세요." /><SetupNotice /></>;
  if (loading) return <Loading message="로그인 상태 확인 중…" />;
  if (user) return <Navigate to={destination} replace />;
  return <div className="auth-page">
    <PageHeading eyebrow="WELCOME" title={mode === 'signup' ? '계정 만들기' : '로그인'} description="내 학습 기록을 안전하게 관리하세요." />
    <form className="card form-card" onSubmit={e => { e.preventDefault(); authenticate(mode); }}>
      <Field label="이메일" name="email"><input id="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required disabled={busy} /></Field>
      <Field label="비밀번호" name="password" hint="6자 이상"><input id="password" type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} minLength="6" required disabled={busy} /></Field>
      {error && <p role="alert" className="inline-error">{error}</p>}{message && <p role="status" className="success-message">{message}</p>}
      <Button type="submit" disabled={busy}>{busy ? '처리 중…' : mode === 'signup' ? '가입하기' : '로그인'}</Button>
      <Button variant="text" disabled={busy} onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); setMessage(''); }}>{mode === 'login' ? '처음이신가요? 계정 만들기' : '이미 계정이 있나요? 로그인'}</Button>
      <hr /><Button variant="secondary" disabled={busy} onClick={() => authenticate('guest')}>게스트로 시작하기</Button><p className="hint">게스트 계정은 현재 브라우저에서만 유지됩니다. 로그아웃하면 기존 게스트 기록에 다시 접근하기 어려울 수 있습니다.</p>
    </form>
  </div>;
}
