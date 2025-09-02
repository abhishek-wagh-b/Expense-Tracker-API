import { useState } from "react";
import { login } from "../api/endpoints";

export default function Login() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [err,setErr]=useState("");
  const onSubmit = async (e:any)=>{ e.preventDefault(); setErr("");
    try{
      const data = await login({email,password});
      const token = data?.token ?? data?.access; // adapt to your login response
      if(!token) throw new Error("No token in response");
      localStorage.setItem("token", token);
      window.location.href="/app/expenses";
    }catch(e:any){ setErr(e?.response?.data?.detail || "Login failed"); }
  };
  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-6 rounded border">
      <h1 className="text-xl font-semibold mb-4">Login</h1>
      {err && <p className="text-red-600 mb-3">{err}</p>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="bg-slate-900 text-white px-4 py-2 rounded w-full">Sign in</button>
      </form>
      <p className="text-sm mt-3">No account? <a className="underline" href="/register">Register</a></p>
    </div>
  );
}
