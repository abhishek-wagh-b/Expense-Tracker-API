import { useEffect, useState } from "react";
import { getMonthlySummary } from "../api/endpoints";

export default function Summary() {
  const [params,setParams]=useState<any>({ });
  const [data,setData]=useState<any[]>([]);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{ (async()=>{ setLoading(true); const d=await getMonthlySummary(params); setData(d); setLoading(false); })(); },[JSON.stringify(params)]);
  return (
    <div>
      <div className="flex gap-3 mb-4">
        <input type="date" className="border p-2 rounded" onChange={e=>setParams((p:any)=>({ ...p, start:e.target.value || undefined }))}/>
        <input type="date" className="border p-2 rounded" onChange={e=>setParams((p:any)=>({ ...p, end:e.target.value || undefined }))}/>
      </div>
      {loading ? <p>Loading…</p> :
        <div className="bg-white border rounded p-4">
          <h2 className="font-semibold mb-3">Monthly totals</h2>
          <ul className="list-disc ml-6">
            {data.map((r:any)=> <li key={r.month}>{r.month}: ₹{Number(r.total).toFixed(2)}</li>)}
          </ul>
        </div>
      }
    </div>
  );
}
