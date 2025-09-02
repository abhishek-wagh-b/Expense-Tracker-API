import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./auth/AuthContext";
import PrivateRoute from "./auth/PrivateRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Expenses from "./pages/Expenses";
import ExpenseForm from "./pages/ExpenseForm";
import Summary from "./pages/Summary";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";

const qc = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route element={<PrivateRoute />}>
              <Route path="/app" element={<Layout />}>
                <Route index element={<Expenses />} />
                <Route path="expenses" element={<Expenses />} />
                <Route path="expenses/new" element={<ExpenseForm />} />
                <Route path="expenses/:id/edit" element={<ExpenseForm />} />
                <Route path="summary" element={<Summary />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
