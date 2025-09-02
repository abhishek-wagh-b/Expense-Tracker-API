import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Ctx = { token:string|null; setToken:(t:string|null)=>void; logout:()=>void; };
const AuthCtx = createContext<Ctx | null>(null);

export function AuthProvider({ children }:{ children:React.ReactNode }) {
  const [token, setTokenState] = useState<string|null>(null);
  useEffect(()=>{ setTokenState(localStorage.getItem("token")); }, []);
  const setToken = (t:string|null) => { t ? localStorage.setItem("token", t) : localStorage.removeItem("token"); setTokenState(t); };
  const logout = () => setToken(null);
  const value = useMemo(()=>({ token, setToken, logout }),[token]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
export const useAuth = () => {
  const v = useContext(AuthCtx);
  if (!v) throw new Error("AuthProvider missing");
  return v;
};
