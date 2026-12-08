import { Link } from "react-router-dom";
export default function ItemCard({item}) {
  return <article className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900 transition hover:-translate-y-1 hover:border-cyan-400/40">
    <div className={"flex h-36 items-center justify-center bg-gradient-to-br "+item.cor}><span className="text-6xl">{item.icone}</span></div>
    <div className="p-6"><span className="text-xs font-bold uppercase tracking-widest text-cyan-400">{item.categoria}</span><h3 className="mt-2 text-xl font-bold text-white">{item.nome}</h3><p className="mt-3 min-h-20 text-sm leading-6 text-slate-400">{item.descricao}</p>
    <div className="mt-5 flex items-center justify-between gap-3"><span className="text-xs text-slate-500">{item.nivel} · {item.duracao}</span><Link to={"/item/"+item.id} className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-400 hover:text-slate-950">Ver detalhes →</Link></div></div>
  </article>;
}