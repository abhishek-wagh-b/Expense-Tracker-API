import { useEffect, useState } from "react";
import { createExpense, getExpense, updateExpense } from "../api/endpoints";
import { useParams, useNavigate } from "react-router-dom";

export default function ExpenseForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const [v,setV]=useState({ amount:"", category:"FOOD", description:"", date:"" });
  const [err,setErr]=useState("");

  useEffect(()=>{ if(id){ getExpense(Number(id)).then((d:any)=>setV({ amount:String(d.amount), category:d.category, description:d.description, date:d.date })); } },[id]);

  const submit = async (e:any)=>{ e.preventDefault(); setErr("");
    try{
      const payload = { ...v, amount: Number(v.amount) };
      if(id) await updateExpense(Number(id), payload); else await createExpense(payload);
      nav("/app/expenses");
    }catch(e:any){ setErr("Save failed"); }
  };

  return (
    <div className="max-w-lg">
      <h1 className="text-xl font-semibold mb-4">{id ? "Edit expense" : "New expense"}</h1>
      {err && <p className="text-red-600 mb-2">{err}</p>}
      <form onSubmit={submit} className="bg-white border rounded p-4 space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Amount" type="number" step="0.01" value={v.amount} onChange={e=>setV({...v, amount:e.target.value})}/>
        <select className="w-full border p-2 rounded" value={v.category} onChange={e=>setV({...v, category:e.target.value})}>
          <option>FOOD</option><option>TRANSPORT</option><option>RENT</option><option>SHOPPING</option><option>OTHER</option>
        </select>
        <input className="w-full border p-2 rounded" placeholder="Description" value={v.description} onChange={e=>setV({...v, description:e.target.value})}/>
        <input className="w-full border p-2 rounded" type="date" value={v.date} onChange={e=>setV({...v, date:e.target.value})}/>
        <div className="flex gap-2">
          <button className="bg-slate-900 text-white px-4 py-2 rounded">{id ? "Update" : "Create"}</button>
          <button type="button" className="border px-4 py-2 rounded" onClick={()=>nav("/app/expenses")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
