import { useEffect, useMemo, useState } from "react";
import { deleteExpense, getExpenses } from "../api/endpoints";

export default function Expenses() {
  const [params,setParams]=useState({ page:1, page_size:10, ordering:"-date" } as any);
  const [data,setData]=useState<any>(null); const [loading,setLoading]=useState(true); const [err,setErr]=useState("");
  const load = async()=>{ setLoading(true); setErr("");
    try{ const d = await getExpenses(params); setData(d); }catch(e:any){ setErr("Failed to load"); }finally{ setLoading(false); }
  };
  useEffect(()=>{ load(); },[JSON.stringify(params)]);
  const onDelete = async(id:number)=>{ if(!confirm("Delete expense?"))return; await deleteExpense(id); load(); };

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-3">
        <input type="date" className="border p-2 rounded" onChange={e=>setParams((p:any)=>({ ...p, start:e.target.value || undefined, page:1 }))} />
        <input type="date" className="border p-2 rounded" onChange={e=>setParams((p:any)=>({ ...p, end:e.target.value || undefined, page:1 }))} />
        <select className="border p-2 rounded" onChange={e=>setParams((p:any)=>({ ...p, category:e.target.value || undefined, page:1 }))}>
          <option value="">All categories</option>
          <option>FOOD</option><option>TRANSPORT</option><option>RENT</option><option>SHOPPING</option><option>OTHER</option>
        </select>
        <input className="border p-2 rounded" placeholder="Search description" onChange={e=>setParams((p:any)=>({ ...p, search:e.target.value || undefined, page:1 }))} />
        <select className="border p-2 rounded" value={params.ordering} onChange={e=>setParams((p:any)=>({ ...p, ordering:e.target.value }))}>
          <option value="-date">Date desc</option><option value="date">Date asc</option>
          <option value="-amount">Amount desc</option><option value="amount">Amount asc</option>
        </select>
        <a href="/app/expenses/new" className="ml-auto bg-slate-900 text-white px-3 py-2 rounded">Add Expense</a>
      </div>

      {loading ? <p>Loading…</p> : err ? <p className="text-red-600">{err}</p> : (
        <div className="bg-white border rounded">
          <table className="w-full">
            <thead><tr className="text-left bg-slate-100">
              <th className="p-2">Date</th><th className="p-2">Category</th><th className="p-2">Description</th><th className="p-2 text-right">Amount</th><th className="p-2">Actions</th>
            </tr></thead>
            <tbody>
              {(data.results ?? data).map((x:any)=>(
                <tr key={x.id} className="border-t">
                  <td className="p-2">{x.date}</td>
                  <td className="p-2">{x.category}</td>
                  <td className="p-2">{x.description}</td>
                  <td className="p-2 text-right">₹{Number(x.amount).toFixed(2)}</td>
                  <td className="p-2">
                    <a className="text-blue-600 mr-3" href={`/app/expenses/${x.id}/edit`}>Edit</a>
                    <button className="text-red-600" onClick={()=>onDelete(x.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center gap-2 p-2">
            <button disabled={!data.previous} className="border px-2 py-1 rounded disabled:opacity-50" onClick={()=>setParams((p:any)=>({ ...p, page:p.page-1 }))}>Prev</button>
            <span>Page {params.page}</span>
            <button disabled={!data.next} className="border px-2 py-1 rounded disabled:opacity-50" onClick={()=>setParams((p:any)=>({ ...p, page:p.page+1 }))}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
