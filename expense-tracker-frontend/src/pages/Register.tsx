import { useState } from "react";
import { register } from "../api/endpoints";

export default function Register() {
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [err,setErr]=useState(""); const [ok,setOk]=useState(false);
  const onSubmit=async(e:any)=>{ e.preventDefault(); setErr(""); setOk(false);
    try{ await register({name,email,password}); setOk(true); }
    catch(e:any){ setErr(e?.response?.data?.detail || "Registration failed"); }
  };
  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-6 rounded border">
      <h1 className="text-xl font-semibold mb-4">Register</h1>
      {ok && <p className="text-green-600 mb-3">Registered. You can login now.</p>}
      {err && <p className="text-red-600 mb-3">{err}</p>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="bg-slate-900 text-white px-4 py-2 rounded w-full">Create account</button>
      </form>
    </div>
  );
}
