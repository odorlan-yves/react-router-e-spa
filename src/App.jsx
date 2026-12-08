import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Listagem from "./pages/Listagem.jsx";
import Detalhes from "./pages/Detalhes.jsx";
function NaoEncontrada() { return <section className="py-20 text-center"><h1 className="text-4xl font-black text-white">Página não encontrada</h1><p className="mt-3 text-slate-400">Verifique o endereço e tente novamente.</p></section>; }
export default function App() {
  return <Routes><Route element={<Layout/>}><Route path="/" element={<Home/>}/><Route path="/listagem" element={<Listagem/>}/><Route path="/item/:id" element={<Detalhes/>}/><Route path="*" element={<NaoEncontrada/>}/></Route></Routes>;
}