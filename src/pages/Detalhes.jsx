import { Link, useParams } from "react-router-dom";
import { items } from "../data/items.js";
export default function Detalhes() {
  const {id}=useParams();
  const item=items.find(conteudo=>conteudo.id===id);
  if(!item) return <section className="mx-auto max-w-xl py-20 text-center"><div className="text-6xl">🔎</div><h1 className="mt-6 text-3xl font-black text-white">Conteúdo não encontrado</h1><p className="mt-3 text-slate-400">Não existe um conteúdo com o identificador {id}.</p><Link to="/listagem" className="mt-7 inline-flex rounded-full bg-cyan-400 px-6 py-3 font-bold text-slate-950">Voltar à listagem</Link></section>;
  return <section className="mx-auto max-w-3xl"><Link to="/listagem" className="text-sm font-semibold text-cyan-400 hover:text-cyan-300">← Voltar para conteúdos</Link>
    <div className={"mt-7 grid min-h-64 place-items-center rounded-[2rem] bg-gradient-to-br "+item.cor}><span className="text-8xl">{item.icone}</span></div>
    <div className="mt-8"><span className="text-xs font-bold uppercase tracking-widest text-cyan-400">{item.categoria}</span><h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">{item.nome}</h1><p className="mt-6 text-lg leading-8 text-slate-300">{item.descricao}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-white/10 bg-slate-900 p-5"><p className="text-xs uppercase tracking-widest text-slate-500">Nível</p><p className="mt-2 font-bold text-white">{item.nivel}</p></div><div className="rounded-2xl border border-white/10 bg-slate-900 p-5"><p className="text-xs uppercase tracking-widest text-slate-500">Duração estimada</p><p className="mt-2 font-bold text-white">{item.duracao}</p></div></div>
      <p className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5 text-sm text-slate-300"><strong className="text-cyan-300">Parâmetro da rota:</strong> useParams() capturou o ID <code className="rounded bg-slate-800 px-2 py-1 text-cyan-200">{id}</code> diretamente da URL.</p>
    </div></section>;
}