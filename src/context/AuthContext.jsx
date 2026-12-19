import { createContext, useContext, useEffect, useState } from 'react';
import { configured, supabase } from '../lib/supabase.js';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(configured);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!configured) return;
    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      setSession(data.session);
      setError(error);
      setLoading(false);
    }).catch(error => {
      if (active) { setError(error); setLoading(false); }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, current) => {
      if (active) { setSession(current); setLoading(false); }
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);
  return <AuthContext.Provider value={{ user: session?.user || null, loading, error, configured }}>
    {children}
  </AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
