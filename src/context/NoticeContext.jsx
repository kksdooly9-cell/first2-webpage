import { createContext, useContext, useEffect, useState } from 'react';

const NoticeContext = createContext(null);
export function NoticeProvider({ children }) {
  const [notice, setNotice] = useState('');
  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(''), 4500);
    return () => clearTimeout(timeout);
  }, [notice]);
  return <NoticeContext.Provider value={setNotice}>
    {children}
    {notice && <div className="toast" role="status"><span>✓</span> {notice}<button type="button" aria-label="알림 닫기" onClick={() => setNotice('')}>×</button></div>}
  </NoticeContext.Provider>;
}
export const useNotice = () => useContext(NoticeContext);
