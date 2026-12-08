import { useMemo, useState } from "react";
import ItemCard from "../components/ItemCard.jsx";
import { items } from "../data/items.js";
export default function Listagem() {
  const [busca,setBusca]=useState("");
  const filtrados=useMemo(()=>items.filter(item=>(item.nome+" "+item.categoria).toLowerCase().includes(busca.toLowerCase())),[busca]);
  return <section><div className="max-w-2xl"><span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Biblioteca</span><h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">Explore conteúdos</h1><p className="mt-4 leading-7 text-slate-400">Encontre um assunto para estudar e veja os detalhes de cada conteúdo.</p></div>
    <div className="mt-8 max-w-md"><label htmlFor="busca" className="mb-2 block text-sm font-semibold text-slate-300">Buscar por nome ou categoria</label><input id="busca" value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Ex.: React, Design..." className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"/></div>
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtrados.map(item=><ItemCard key={item.id} item={item}/>)}</div>
    {filtrados.length===0&&<p className="mt-10 rounded-2xl border border-dashed border-white/15 p-8 text-center text-slate-400">Nenhum conteúdo encontrado para essa busca.</p>}
  </section>;
}