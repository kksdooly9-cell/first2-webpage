import { useCallback, useEffect, useState } from 'react';
import { getItems, getItem } from '../lib/items.js';

// 로딩, 성공, 빈 상태, 실패를 모든 조회 페이지에서 동일하게 다룹니다.
function useRemote(loader) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ data: null, loading: true, error: null });
  useEffect(() => {
    let active = true;
    setResult({ data: null, loading: true, error: null });
    loader()
      .then(data => { if (active) setResult({ data, loading: false, error: null }); })
      .catch(error => { if (active) setResult({ data: null, loading: false, error }); });
    // 이동 후 늦게 도착한 응답이 새 화면을 덮지 않도록 방지
    return () => { active = false; };
  }, [loader, attempt]);
  return { ...result, retry: () => setAttempt(value => value + 1) };
}

export function useItems() {
  return useRemote(getItems);
}
export function useItemDetail(id) {
  const loader = useCallback(() => getItem(id), [id]);
  return useRemote(loader);
}
