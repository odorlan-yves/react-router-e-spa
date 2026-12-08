import { NavLink } from "react-router-dom";

export default function NavBar() {
  const links = [{to:"/",label:"Início",end:true},{to:"/listagem",label:"Explorar"}];
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Navegação principal">
      <NavLink to="/" className="flex items-center gap-2 text-xl font-black text-white"><span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-400 text-slate-950">E</span> explora<span className="text-cyan-400">.</span></NavLink>
      <div className="flex items-center gap-2">{links.map(link=><NavLink key={link.to} to={link.to} end={link.end} className={({isActive})=>"rounded-full px-4 py-2 text-sm font-semibold transition "+(isActive?"bg-cyan-400 text-slate-950":"text-slate-300 hover:bg-white/10 hover:text-white")}>{link.label}</NavLink>)}</div>
    </nav>
  </header>;
}