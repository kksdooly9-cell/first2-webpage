import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
export const configured = Boolean(url && /^https:\/\/[^/]+\.supabase\.co\/?$/.test(url) && !url.includes('YOUR-PROJECT') && key && !key.includes('YOUR-PUBLISHABLE') && !key.startsWith('sb_secret_'));
export const supabase = configured ? createClient(url, key) : null;

export function errorMessage(error) {
  if (error?.code === '42P01' || error?.code === 'PGRST205') return '학습 기록 테이블이 없습니다. Supabase SQL 설정을 확인해 주세요.';
  if (error?.code === '42501') return '접근 권한이 없습니다. 로그인 상태와 RLS 정책을 확인해 주세요.';
  if (error?.message === 'Failed to fetch' || /fetch|network/i.test(error?.message || '')) return '네트워크 연결을 확인하고 다시 시도해 주세요.';
  return error?.message || '요청에 실패했습니다. 다시 시도해 주세요.';
}
