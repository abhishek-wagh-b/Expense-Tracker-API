import api from "./axios";
export const register = (d:{email:string;name:string;password:string}) => api.post("/register", d).then(r=>r.data);
export const login = (d:{email:string;password:string}) => api.post("/login", d).then(r=>r.data);
export const getExpenses = (params:Record<string,any>) => api.get("/expenses", { params }).then(r=>r.data);
export const getExpense = (id:number) => api.get(`/expenses/${id}`).then(r=>r.data);
export const createExpense = (p:any) => api.post("/expenses", p).then(r=>r.data);
export const updateExpense = (id:number, p:any) => api.put(`/expenses/${id}`, p).then(r=>r.data);
export const deleteExpense = (id:number) => api.delete(`/expenses/${id}`).then(r=>r.data);
export const getMonthlySummary = (params:Record<string,any>) => api.get("/expenses/monthly_summary", { params }).then(r=>r.data);
