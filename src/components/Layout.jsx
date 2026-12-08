import { Outlet } from "react-router-dom";
import NavBar from "./NavBar.jsx";
export default function Layout() {
  return <div className="min-h-screen bg-slate-950 text-slate-100"><NavBar/><main className="mx-auto min-h-screen max-w-6xl px-5 pb-16 pt-28"><Outlet/></main><footer className="border-t border-white/10 px-5 py-7 text-center text-sm text-slate-500">Feito com React Router e Tailwind CSS.</footer></div>;
}