import { Link } from "react-router-dom";
export default function Home() {
  return <section className="grid min-h-[65vh] items-center gap-12 py-10 md:grid-cols-[1.15fr_0.85fr]">
    <div><span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-300">Conhecimento em movimento</span>
      <h1 className="mt-7 max-w-2xl text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl">Explore novas ideias. <span className="text-cyan-400">Aprenda</span> no seu ritmo.</h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">Um espaço para descobrir conteúdos de tecnologia, programação e criatividade. Escolha um tema e comece sua próxima jornada.</p>
      <div className="mt-9 flex flex-wrap gap-4"><Link to="/listagem" className="rounded-full bg-cyan-400 px-7 py-3.5 font-bold text-slate-950 hover:bg-cyan-300">Explorar conteúdos</Link><a href="#sobre" className="rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white hover:bg-white/10">Saiba mais</a></div>
    </div>
    <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-[3rem] border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl shadow-cyan-950/40"><div className="text-center"><div className="text-8xl">🚀</div><p className="mt-5 text-sm font-bold uppercase tracking-widest text-cyan-300">Seu próximo passo</p></div><span className="absolute right-8 top-10 rounded-2xl bg-violet-500 px-4 py-3 text-2xl">✦</span><span className="absolute bottom-12 left-7 rounded-2xl bg-emerald-400 px-4 py-3 text-2xl">✓</span></div>
    <div id="sobre" className="border-t border-white/10 pt-8 md:col-span-2"><p className="text-sm leading-7 text-slate-500">Navegue pelas páginas sem recarregar o navegador. A aplicação utiliza React Router para controlar as rotas e apresentar uma experiência SPA.</p></div>
  </section>;
}