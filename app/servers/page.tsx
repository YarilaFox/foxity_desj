"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Server = { id?:string; title:string; description:string; image:string; icon:string; members:number; votes:number; category:string; isNew?:boolean; multiplier?:number };

const newProjects = [
  ["МАЙНКРАФТ СНГ","https://cdn.discordapp.com/icons/1260570268959637544/7c1aeaf30d9781a39d97ea558e05bd42.png?size=2048"],
  ["WANTED SMP","https://cdn.discordapp.com/icons/1537050998290387046/7b433e33974b08fa99d8e155c8f33919.png?size=2048"],
  ["SUMETA","https://cdn.discordapp.com/icons/1369331194767872030/14b7ef42b80b09c274c8813b417646cc.png?size=2048"],
  ["CLOWN HUB","https://cdn.discordapp.com/icons/1531951462714703872/4209d43f5cb3b4b723517b95d7be1160.png?size=2048"],
  ["MSMP Community","https://cdn.discordapp.com/icons/1529113367791534272/62611bb36d1e89aa439245aa8e167d92.png?size=2048"],
];

const servers:Server[] = [
  { title:"Femboy Party",description:"Тёплое комьюнити для общения, новых знакомств и ламповых вечеров.",image:"https://foxity.foxbot.su/media/covers/98b1e2875ec7e7462fbd8b475aca7a3c.webp",icon:"https://cdn.discordapp.com/icons/1386381286754746439/53ae1f044020d76a0a9ec56eee66c293.png?size=256",members:16522,votes:70,category:"Furry",multiplier:2 },
  { title:"Immortal Furry",description:"Активное furry-комьюнити с творчеством, общением и событиями.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",icon:"https://cdn.discordapp.com/icons/833381161950642206/18bd4df3ac5c887361030678e04503cf.png?size=2048",members:142,votes:55,category:"Furry" },
  { title:"FemParty Lounge",description:"Свободное общение, игры и уютные голосовые каналы.",image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",icon:"https://cdn.discordapp.com/icons/1478765997640122368/1e45119309c9d5ac55a7085e471017d6.png?size=2048",members:923,votes:25,category:"Общение" },
  { title:"Пушистая секта",description:"Ламповый furry-сервер с ивентами и тёплым сообществом.",image:"https://foxity.foxbot.su/backgrounds/pink.png",icon:"https://cdn.discordapp.com/icons/1021557309668868207/3989ae3eb2e774a46a86c0173efe4592.png?size=2048",members:2380,votes:49,category:"Furry" },
  { title:"CLOWN HUB (RU)",description:"Игровой сервер с самоиронией, музыкой и живыми ивентами.",image:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",icon:"https://cdn.discordapp.com/icons/1531951462714703872/4209d43f5cb3b4b723517b95d7be1160.png?size=2048",members:1840,votes:38,category:"Игровые",isNew:true },
  { title:"Horizon Paws",description:"Уютное сообщество со своей экономикой, ботом и активностями.",image:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",icon:"https://cdn.discordapp.com/icons/1409204596747927685/a_7b38c7f66db782427fb26f5724db0e7a.gif?size=2048",members:1127,votes:31,category:"Общение" },
  { id:"1260570268959637544",title:"МАЙНКРАФТ СНГ",description:"Русскоязычное сообщество игроков Minecraft.",image:"https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=1200&q=80",icon:"https://cdn.discordapp.com/icons/1260570268959637544/7c1aeaf30d9781a39d97ea558e05bd42.png?size=2048",members:3240,votes:44,category:"Minecraft",isNew:true },
  { title:"SUMETA",description:"Спокойный сервер, где легко найти компанию и начать общение.",image:"https://foxity.foxbot.su/backgrounds/pink.png",icon:"https://cdn.discordapp.com/icons/1369331194767872030/14b7ef42b80b09c274c8813b417646cc.png?size=2048",members:1680,votes:36,category:"Общение",isNew:true },
  { title:"WANTED SMP",description:"Русскоязычный PvP-сервер Minecraft про охоту за головами.",image:"https://foxity.foxbot.su/backgrounds/orange.png",icon:"https://cdn.discordapp.com/icons/1537050998290387046/7b433e33974b08fa99d8e155c8f33919.png?size=2048",members:974,votes:28,category:"Minecraft",isNew:true },
  { title:"MSMP Community",description:"Сообщество авторов и будущее независимого стриминга.",image:"https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?auto=format&fit=crop&w=1200&q=80",icon:"https://cdn.discordapp.com/icons/1529113367791534272/62611bb36d1e89aa439245aa8e167d92.png?size=2048",members:742,votes:22,category:"Контент",isNew:true },
  { title:"IT Heaven",description:"Пространство для тех, кто изучает разработку и технологии.",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",icon:"https://cdn.discordapp.com/icons/1517115330370080769/6f196abce5d2680e48a9346f7190391f.png?size=2048",members:2630,votes:41,category:"Обучение" },
  { title:"Femboy Home",description:"Милое пространство без токсичности для игр и новых друзей.",image:"https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80",icon:"https://cdn.discordapp.com/icons/1449103222949150834/fb3be28f551ac27d58c397e2ca3a676b.png?size=2048",members:1350,votes:33,category:"Общение" },
];

const categories = ["Все","Furry","Игровые","Контент","Minecraft","Общение","Обучение"];

function Icon({name,size=18}:{name:"search"|"users"|"arrow"|"plus"|"sliders"|"spark"|"vote"|"boost"|"eye"|"hidden";size?:number}) {
  if(name==="users") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M125.18,156.94a64,64,0,1,0-82.36,0,100.23,100.23,0,0,0-39.49,32,12,12,0,0,0,19.35,14.2,76,76,0,0,1,122.64,0,12,12,0,0,0,19.36-14.2A100.33,100.33,0,0,0,125.18,156.94ZM44,108a40,40,0,1,1,40,40A40,40,0,0,1,44,108Zm206.1,97.67a12,12,0,0,1-16.78-2.57A76.31,76.31,0,0,0,172,172a12,12,0,0,1,0-24,40,40,0,1,0-10.3-78.67,12,12,0,1,1-6.16-23.19,64,64,0,0,1,57.64,110.8,100.23,100.23,0,0,1,39.49,32A12,12,0,0,1,250.1,205.67Z"/></svg>;
  if(name==="vote") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z"/></svg>;
  if(name==="boost") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z"/></svg>;
  if(name==="eye") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M251,123.13c-.37-.81-9.13-20.26-28.48-39.61C196.63,57.67,164,44,128,44S59.37,57.67,33.51,83.52C14.16,102.87,5.4,122.32,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212s68.63-13.66,94.48-39.51c19.36-19.35,28.12-38.79,28.49-39.61A12.08,12.08,0,0,0,251,123.13Zm-46.06,33C183.47,177.27,157.59,188,128,188s-55.47-10.73-76.91-31.88A130.36,130.36,0,0,1,29.52,128,130.45,130.45,0,0,1,51.09,99.89C72.54,78.73,98.41,68,128,68s55.46,10.73,76.91,31.89A130.36,130.36,0,0,1,226.48,128,130.45,130.45,0,0,1,204.91,156.12ZM128,84a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,84Zm0,64a20,20,0,1,1,20-20A20,20,0,0,1,128,148Z"/></svg>;
  const common={width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round" as const,strokeLinejoin:"round" as const,"aria-hidden":true};
  if(name==="search") return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
  if(name==="arrow") return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
  if(name==="plus") return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
  if(name==="sliders") return <svg {...common}><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>;
  if(name==="hidden") return <svg {...common}><path d="m3 3 18 18"/><path d="M10.6 10.7a2 2 0 0 0 2.7 2.7"/><path d="M9.9 4.2A10.8 10.8 0 0 1 12 4c5.5 0 9.5 5.3 9.5 5.3a16 16 0 0 1-2.4 3.1M6.5 6.5A16.8 16.8 0 0 0 2.5 12s4 5.3 9.5 5.3a10.6 10.6 0 0 0 3.3-.5"/></svg>;
  return <svg {...common}><path d="m12 3-1.4 4.2L7 9l3.6 1.8L12 15l1.4-4.2L17 9l-3.6-1.8L12 3Z"/></svg>;
}

function ServerCard({server}:{server:Server}) { return <article className="server-catalog-card">
  <div className="server-card-cover" style={{backgroundImage:`linear-gradient(180deg,transparent 18%,#111112 100%),url(${server.image})`}}>{server.isNew&&<span className="server-new-badge">Новый</span>}</div>
  <div className="server-card-body"><div className="server-icon-wrap"><img src={server.icon} alt=""/></div><span className="server-visibility-badge" title="Скрытый контент"><Icon name="hidden" size={12}/></span><div className="server-card-heading"><h2>{server.title}</h2><span><Icon name="boost" size={10}/>{server.multiplier??1}X</span></div><p>{server.description}</p>
  <div className="server-card-stats"><span><Icon name="users" size={15}/>{server.members.toLocaleString("ru-RU")}</span><span><Icon name="vote" size={13}/>{server.votes}</span></div>
  <div className="server-card-actions">{server.id?<Link href={`/servers/${server.id}`}><Icon name="eye" size={16}/>Детали</Link>:<button type="button"><Icon name="eye" size={16}/>Детали</button>}<button type="button"><Icon name="boost" size={16}/>Войти</button></div></div>
  </article> }

export default function ServersPage(){
  const[query,setQuery]=useState(""); const[category,setCategory]=useState("Все"); const[sort,setSort]=useState("rating"); const[isSearchStuck,setIsSearchStuck]=useState(false); const[searchCollapsed,setSearchCollapsed]=useState(false);
  useEffect(()=>{const onScroll=()=>setIsSearchStuck(window.scrollY>290);onScroll();window.addEventListener("scroll",onScroll,{passive:true});return()=>window.removeEventListener("scroll",onScroll)},[]);
  useEffect(()=>{const timer=window.setTimeout(()=>setSearchCollapsed(true),2300);return()=>window.clearTimeout(timer)},[]);
  const visibleServers=useMemo(()=>{const q=query.trim().toLocaleLowerCase("ru");const filtered=servers.filter(server=>(category==="Все"||server.category===category)&&(!q||`${server.title} ${server.description} ${server.category}`.toLocaleLowerCase("ru").includes(q)));return [...filtered].sort((a,b)=>sort==="new"?Number(Boolean(b.isNew))-Number(Boolean(a.isNew)):sort==="popular"?b.members-a.members:b.votes-a.votes)},[category,query,sort]);
  function onSearch(event:FormEvent){event.preventDefault();document.getElementById("server-results")?.scrollIntoView({behavior:"smooth",block:"start"})}
  return <div className="servers-page">
    <header className="servers-header container"><Link href="/" className="servers-brand"><span>FOXITY</span><b>.SERVERS</b></Link><nav aria-label="Основная навигация"><Link className="active" href="/servers">Серверы</Link><Link href="/bots">Боты</Link><Link href="/partners">Партнёры</Link></nav><div className="servers-header-actions"><Link href="/dashboard"><Icon name="plus" size={16}/>Добавить</Link><button type="button">Войти <Icon name="arrow" size={15}/></button></div></header>
    <main className="servers-main container">
      <section className="new-projects-rail" aria-label="Новые проекты"><div className="new-projects-label"><Icon name="spark" size={17}/><strong>Новые</strong></div><div className="new-projects-list">{newProjects.map(([title,icon])=><Link href="/servers" key={title}><img src={icon} alt=""/><span><strong>{title}</strong><small>Новый</small></span></Link>)}</div></section>
      <div className="servers-title-row"><h1>Серверы</h1><b>{servers.length}</b></div>
      <section className={`servers-discovery ${isSearchStuck?"is-stuck":""} ${searchCollapsed?"search-collapsed":""}`} aria-label="Поиск и фильтры"><form onSubmit={onSearch}><span className="sticky-servers-mark">.SERVERS</span><label><Icon name="search" size={19}/><input value={query} onChange={event=>{setQuery(event.target.value);setSearchCollapsed(false)}} placeholder="Название, тег или тематика…" aria-label="Поиск серверов"/></label><span className="servers-filter-icon"><Icon name="sliders" size={17}/></span><select value={sort} onChange={event=>setSort(event.target.value)} aria-label="Сортировка серверов"><option value="rating">По рейтингу</option><option value="new">Сначала новые</option><option value="popular">Популярные</option></select><button type="submit"><span>Найти</span><Icon name="search" size={18}/></button></form><div className="servers-category-list" aria-label="Категории серверов">{categories.map(item=><button type="button" key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{item}</button>)}</div></section>
      <div className="servers-results-heading" id="server-results">{query&&<button type="button" onClick={()=>setQuery("")}>Сбросить поиск</button>}</div><section className="servers-catalog-grid" aria-live="polite">{visibleServers.map(server=><ServerCard key={server.title} server={server}/>)}</section>{!visibleServers.length&&<div className="servers-empty"><Icon name="search" size={25}/><h2>Ничего не найдено</h2><p>Попробуйте другой запрос или категорию.</p></div>}
    </main>
    <footer className="footer"><div className="container footer-inner"><div><Link href="/" className="logo">FOXITY<span>.</span></Link><p>Каталог Discord-серверов и ботов.</p></div><div className="footer-links"><Link href="/servers">Серверы</Link><Link href="/bots">Боты</Link><Link href="/partners">Партнёры</Link></div><span className="copyright">© 2026 Foxity</span></div></footer>
  </div>
}
