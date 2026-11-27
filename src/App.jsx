import { lazy, Suspense } from 'react'; import { Routes, Route, useLocation } from 'react-router-dom'
import SmoothScroll from './components/SmoothScroll.jsx'; import Header from './components/Header.jsx'; import Footer from './components/Footer.jsx'; import GameClickFx from './components/GameClickFx.jsx'
const Home=lazy(()=>import('./pages/Home.jsx')), Games=lazy(()=>import('./pages/Games.jsx')), GameDetails=lazy(()=>import('./pages/GameDetails.jsx')), Categories=lazy(()=>import('./pages/Categories.jsx'))
export default function App(){ const {pathname}=useLocation()
  return <SmoothScroll><GameClickFx/><Header/><Suspense fallback={<div className="loading">Loadingâ€¦</div>}>
    <main key={pathname} className="page"><Routes><Route path="/" element={<Home/>}/><Route path="/games" element={<Games/>}/><Route path="/games/:slug" element={<GameDetails/>}/><Route path="/categories" element={<Categories/>}/>
    <Route path="*" element={<section className="wrap pad"><h1>Page not found</h1></section>}/></Routes></main></Suspense><Footer/></SmoothScroll> }



