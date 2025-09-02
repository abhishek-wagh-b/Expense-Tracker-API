import { Link, Outlet, useNavigate } from "react-router-dom";
export default function Layout() {
  const nav = useNavigate();
  const logout = () => { localStorage.removeItem("token"); nav("/login"); };
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-6">
          <Link to="/app/expenses" className="font-semibold">Expense Tracker</Link>
          <Link to="/app/expenses" className="text-sm">Expenses</Link>
          <Link to="/app/summary" className="text-sm">Summary</Link>
          <button onClick={logout} className="ml-auto text-sm text-red-600">Logout</button>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
