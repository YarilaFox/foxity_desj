"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Project = {
  title: string;
  description: string;
  image: string;
  icon: string;
  stats: string;
  votes: string;
  badge?: string;
  verified?: boolean;
};

const servers: Project[] = [
  {
    title: "Femboy Party",
    description: "Тёплое сообщество, новые знакомства и ламповые вечера.",
    image: "https://foxity.foxbot.su/media/covers/98b1e2875ec7e7462fbd8b475aca7a3c.webp",
    icon: "https://cdn.discordapp.com/icons/1386381286754746439/53ae1f044020d76a0a9ec56eee66c293.png?size=256",
    stats: "16 493",
    votes: "68",
    badge: "2×",
  },
  {
    title: "Immortal Furry",
    description: "Добро пожаловать в активное furry-комьюнити.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=75",
    icon: "https://cdn.discordapp.com/icons/833381161950642206/18bd4df3ac5c887361030678e04503cf.png?size=256",
    stats: "142",
    votes: "54",
  },
  {
    title: "FemParty Lounge",
    description: "Свободное общение, игры и уютные голосовые каналы.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=75",
    icon: "https://cdn.discordapp.com/icons/1478765997640122368/1e45119309c9d5ac55a7085e471017d6.png?size=256",
    stats: "919",
    votes: "24",
  },
];

const bots: Project[] = [
  {
    title: "Широ",
    description: "Универсальный Discord-бот для модерации и развлечений.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=75",
    icon: "https://cdn.discordapp.com/avatars/1449858098314612849/817cdf911aaeac77aad7bcd480048d6c.png?size=256",
    stats: "1 540",
    votes: "126",
  },
  {
    title: "Anti Raid Bot",
    description: "Умная защита сервера от рейдов, спама и угроз.",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=75",
    icon: "https://cdn.discordapp.com/avatars/1515174890435776574/e336e79218b3849d829a3992d33272b4.png?size=256",
    stats: "8 402",
    votes: "91",
    verified: true,
  },
  {
    title: "Vlesnix Guard",
    description: "Защита, роли, приватные комнаты и полезные утилиты.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=75",
    icon: "https://cdn.discordapp.com/avatars/1336778419199021118/7e70b36bcd476f7f406880fde2f1c3a3.png?size=256",
    stats: "3 921",
    votes: "77",
  },
  {
    title: "Emoji Stealer",
    description: "Скачивает эмодзи и стикеры с любого Discord-сервера.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=75",
    icon: "https://cdn.discordapp.com/avatars/1233856843517005844/774ba120cc6be663e78cde0c5592ab98.png?size=2048",
    stats: "2 860",
    votes: "64",
    verified: true,
  },
  {
    title: "Akery",
    description: "Автороли, защита, музыка, ИИ и удобная модерация.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=75",
    icon: "https://cdn.discordapp.com/avatars/1049367805402816532/56f8af0a79528573b94a9d504af46bf2.png?size=2048",
    stats: "4 128",
    votes: "83",
    verified: true,
  },
  {
    title: "Lumix",
    description: "ИИ, музыка, игры и инструменты для развития сервера.",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=75",
    icon: "https://cdn.discordapp.com/avatars/1006946815050006539/799f784857b681eaf408ff1b73f0e71e.png?size=2048",
    stats: "6 867",
    votes: "98",
    verified: true,
  },
];

const filters = [
  { id: "community", title: "Комьюнити", tags: ["Модерация", "Логи", "Тикеты", "Роли"] },
  { id: "game", title: "Игровой", tags: ["Модерация", "Музыка", "Экономика", "Развлечение"] },
  { id: "content", title: "Контент", tags: ["Модерация", "Музыка", "Логи", "Роли"] },
  { id: "education", title: "Обучение", tags: ["Модерация", "Тикеты", "Логи", "Роли"] },
  { id: "support", title: "Саппорт", tags: ["Тикеты", "Логи", "Модерация", "Экономика"] },
  { id: "roleplay", title: "Ролевой", tags: ["Модерация", "Экономика", "Музыка", "Развлечение"] },
];

const searchTags = [...new Set(filters.flatMap((item) => item.tags))];

const serversByFilter: Record<string, Project[]> = {
  community: servers,
  game: [
    {
      title: "Gamer's Base",
      description: "Команды, турниры и новые напарники каждый день.",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
      icon: servers[2].icon,
      stats: "12 840",
      votes: "104",
    },
    {
      title: "Night Raid",
      description: "Игровое сообщество для ночных рейдов и кооператива.",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80",
      icon: servers[1].icon,
      stats: "7 315",
      votes: "87",
    },
    {
      title: "Pixel Squad",
      description: "Свой сквад, быстрый поиск пати и живые ивенты.",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80",
      icon: servers[0].icon,
      stats: "5 602",
      votes: "63",
    },
  ],
  content: [
    {
      title: "Creator Hub",
      description: "Площадка для авторов, художников и новых коллабораций.",
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=80",
      icon: servers[1].icon,
      stats: "9 284",
      votes: "112",
    },
    {
      title: "Stream Room",
      description: "Стримы, премьеры и общение с любимыми авторами.",
      image: "https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?auto=format&fit=crop&w=900&q=80",
      icon: servers[0].icon,
      stats: "6 741",
      votes: "76",
    },
    {
      title: "Art District",
      description: "Творческая среда с челленджами и разбором работ.",
      image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=80",
      icon: servers[2].icon,
      stats: "4 190",
      votes: "58",
    },
  ],
};

const catalogServerPool = [...serversByFilter.community, ...serversByFilter.game, ...serversByFilter.content];

const heroPhrases = [
  "Любимых комьюнити",
  "Популярных серверов",
  "Интересных ботов",
  "Новых знакомств",
  "Игровых миров",
  "Уютных сообществ",
  "Полезных инструментов",
  "Творческих команд",
  "Активных кланов",
  "Музыкальных ботов",
  "Надёжной модерации",
  "Тематических клубов",
  "Крутых ивентов",
  "Ролевых миров",
  "Образовательных серверов",
  "Сильных партнёров",
  "Ламповых разговоров",
  "Свежих открытий",
  "Больших идей",
  "Своих людей",
];

const tagStreams = [
  ["#Discord", "#Комьюнити", "#Общение", "#НовыеЗнакомства", "#Актив", "#События"],
  ["Модерация", "Музыка", "Роли", "Экономика", "Игры", "Развлечение"],
  ["#Anime", "#Furry", "#Minecraft", "#RolePlay", "#Творчество", "#Обучение"],
  ["Боты", "Серверы", "Партнёры", "Поддержка", "Озвучка", "Стриминг"],
];

function Icon({ name, size = 18 }: { name: "search" | "users" | "vote" | "arrow" | "spark" | "plus" | "menu" | "server" | "bot"; size?: number }) {
  if (name === "vote") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z"/></svg>;
  if (name === "users") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M125.18,156.94a64,64,0,1,0-82.36,0,100.23,100.23,0,0,0-39.49,32,12,12,0,0,0,19.35,14.2,76,76,0,0,1,122.64,0,12,12,0,0,0,19.36-14.2A100.33,100.33,0,0,0,125.18,156.94ZM44,108a40,40,0,1,1,40,40A40,40,0,0,1,44,108Zm206.1,97.67a12,12,0,0,1-16.78-2.57A76.31,76.31,0,0,0,172,172a12,12,0,0,1,0-24,40,40,0,1,0-10.3-78.67,12,12,0,1,1-6.16-23.19,64,64,0,0,1,57.64,110.8,100.23,100.23,0,0,1,39.49,32A12,12,0,0,1,250.1,205.67Z"/></svg>;
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "search") return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
  if (name === "arrow") return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
  if (name === "spark") return <svg {...common}><path d="m12 3-1.4 4.2L7 9l3.6 1.8L12 15l1.4-4.2L17 9l-3.6-1.8L12 3Z"/><path d="m19 15-.7 2.1L16 18l2.3.9L19 21l.7-2.1L22 18l-2.3-.9L19 15Z"/></svg>;
  if (name === "plus") return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
  if (name === "menu") return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
  if (name === "server") return <svg {...common}><rect x="4" y="4" width="16" height="6" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/><path d="M8 7h.01M8 17h.01"/></svg>;
  return <svg {...common}><rect x="5" y="7" width="14" height="12" rx="4"/><path d="M9 11h.01M15 11h.01M9 15h6M12 7V4M9 4h6"/></svg>;
}

function VerifiedMark() {
  return (
    <span className="verified-mark" title="Верифицированный бот" aria-label="Верифицированный бот">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.1 1.7 2.7-.2.9 2.5 2.3 1.5-.7 2.7 1.2 2.4-1.8 2.1.1 2.7-2.6.8-1.6 2.2-2.5-1-2.5 1-1.6-2.2-2.6-.8.1-2.7L3.5 13l1.2-2.4L4 7.9l2.3-1.5.9-2.5 2.7.2L12 2.4Z"/><path className="verified-check" d="m8.2 12.1 2.35 2.35 5.25-5.25"/></svg>
    </span>
  );
}

function StackBackdropIcon() {
  return <svg className="stack-backdrop-icon" viewBox="0 0 256 256" aria-hidden="true"><path d="M208 32H48a16 16 0 0 0-16 16v40a56 56 0 0 0 56 56h4.7A68.2 68.2 0 0 0 116 160.9V192H80a12 12 0 0 0 0 24h96a12 12 0 0 0 0-24h-36v-31.1A68.2 68.2 0 0 0 163.3 144H168a56 56 0 0 0 56-56V48a16 16 0 0 0-16-16ZM56 88V56h24v52.7A32 32 0 0 1 56 88Zm144 0a32 32 0 0 1-24 20.7V56h24Z"/></svg>;
}

function TrendBackdropIcon() {
  return <svg className="trend-backdrop-icon" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><rect x="34" y="142" width="46" height="78" rx="14"/><rect x="105" y="92" width="46" height="128" rx="14"/><rect x="176" y="36" width="46" height="184" rx="14"/></svg>;
}

function ProjectCard({ project, kind }: { project: Project; kind: "Сервер" | "Бот" }) {
  return (
    <article className="project-card">
      <div className="card-cover" style={{ backgroundImage: `linear-gradient(180deg, transparent 5%, #101011 100%), url(${project.image})` }}>
      </div>
      <div className="card-body">
        <div className="project-icon-wrap">
          <img className="project-icon" src={project.icon} alt="" />
          {kind === "Бот" && <span className="online-dot" title="Бот онлайн" />}
        </div>
        <div className="card-title-row">
          <h3>{project.title}{project.verified && <VerifiedMark/>}</h3>
          {project.badge && <span className="boost">✦ {project.badge}</span>}
        </div>
        <p>{project.description}</p>
        <div className="card-meta">
          <span><Icon name="users" size={15} /> {project.stats}</span>
          <span><Icon name="vote" size={13}/> {project.votes}</span>
        </div>
        <div className="card-actions">
          <button className="ghost-button">Подробнее</button>
          <button className="primary-button">{kind === "Сервер" ? "Войти" : "Добавить"}<Icon name="arrow" size={15}/></button>
        </div>
      </div>
    </article>
  );
}

function Collection({ eyebrow, title, projects, kind }: { eyebrow: string; title: string; projects: Project[]; kind: "Сервер" | "Бот" }) {
  const [carouselStep, setCarouselStep] = useState(0);
  const visibleProjects = useMemo(
    () => Array.from({ length: Math.min(3, projects.length) }, (_, index) => projects[(carouselStep + index) % projects.length]),
    [carouselStep, projects],
  );

  useEffect(() => {
    if (projects.length <= 3) return;
    const timer = window.setInterval(() => setCarouselStep((current) => (current + 1) % projects.length), 10_000);
    return () => window.clearInterval(timer);
  }, [projects.length]);

  return (
    <section className="collection container">
      {kind === "Бот" && <TrendBackdropIcon/>}
      <div className="section-heading">
        <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
        <Link href={kind === "Сервер" ? "/servers" : "/bots"} className="all-link">Смотреть все <Icon name="arrow" size={16}/></Link>
      </div>
      <div className="project-grid" key={carouselStep} aria-live="polite">
        {visibleProjects.map((project) => <ProjectCard key={project.title} project={project} kind={kind}/>) }
      </div>
    </section>
  );
}

function TagStreams() {
  return <section className="tag-streams" aria-label="Популярные направления Foxity">
    {tagStreams.map((tags, rowIndex) => <div className={`tag-stream-row row-${rowIndex + 1}`} key={rowIndex}>
      <div className="tag-stream-track">
        {[0, 1].map((copy) => <div className="tag-stream-set" aria-hidden={copy === 1} key={copy}>
          {Array.from({ length: 6 }, (_, repeat) => tags.map((tag) => <span key={`${copy}-${repeat}-${tag}`}>{tag}</span>))}
        </div>)}
      </div>
    </div>)}
  </section>;
}

export default function Home() {
  const router = useRouter();
  const [filter, setFilter] = useState("community");
  const [query, setQuery] = useState("");
  const [activePhrase, setActivePhrase] = useState(1);
  const [searchCollapsed, setSearchCollapsed] = useState(false);
  const currentFilter = useMemo(() => filters.find((item) => item.id === filter) ?? filters[0], [filter]);
  const filteredServers = useMemo(() => {
    const start = Math.max(0, filters.findIndex((item) => item.id === filter));
    return Array.from({ length: 3 }, (_, index) => catalogServerPool[(start + index) % catalogServerPool.length]);
  }, [filter]);
  const suggestedTags = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("ru");
    if (!normalizedQuery) return [];
    return searchTags.filter((tag) => tag.toLocaleLowerCase("ru").includes(normalizedQuery)).slice(0, 8);
  }, [query]);

  useEffect(() => {
    const collapseTimer = window.setTimeout(() => setSearchCollapsed(true), 2300);
    const phraseTimer = window.setInterval(() => setActivePhrase((current) => (current + 1) % heroPhrases.length), 2400);
    return () => {
      window.clearTimeout(collapseTimer);
      window.clearInterval(phraseTimer);
    };
  }, []);

  useEffect(() => {
    const filterTimer = window.setInterval(() => {
      setFilter((current) => {
        const index = filters.findIndex((item) => item.id === current);
        return filters[(index + 1) % filters.length].id;
      });
    }, 5200);
    return () => window.clearInterval(filterTimer);
  }, []);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    router.push(`/servers${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  }

  return (
    <>
      <header className="site-header container">
        <Link href="/" className="logo">FOXITY<span>.</span></Link>
        <nav aria-label="Основная навигация"><Link href="/servers">Серверы</Link><Link href="/bots">Боты</Link><Link href="/partners">Партнёры</Link></nav>
        <div className="header-actions">
          <Link href="/dashboard" className="add-project"><Icon name="plus" size={16}/> <span>Добавить</span></Link>
          <button className="profile-button"><span className="profile-avatar">Y</span><span>Yarila</span><span className="chevron">⌄</span></button>
          <button className="menu-button" aria-label="Открыть меню"><Icon name="menu"/></button>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-glow" />
          <div className="hero-composition">
            <p className="hero-kicker">Ваш каталог Discord для</p>
            <div className="phrase-rotator" aria-live="polite">
              {heroPhrases.map((phrase, index) => {
                const relative = (index - activePhrase + heroPhrases.length) % heroPhrases.length;
                const position = relative === 0 ? "active" : relative === 1 ? "next" : relative === heroPhrases.length - 1 ? "previous" : "hidden";
                return <span key={phrase} className={position}>{phrase}</span>;
              })}
            </div>
          </div>
          <div className="hero-controls">
            <form className={`search ${searchCollapsed ? "is-collapsed" : ""}`} onSubmit={onSearch}>
              <input value={query} onChange={(e) => { setQuery(e.target.value); setSearchCollapsed(false); }} aria-label="Поиск по каталогу" placeholder="Найти сервер по названию или тегу" aria-expanded={suggestedTags.length > 0}/>
              <button type="submit" aria-label="Искать"><span className="button-label">Поиск</span><span className="compact-search-icon"><Icon name="search" size={19}/></span></button>
            </form>
            <div className={`search-suggestions ${suggestedTags.length ? "is-visible" : ""}`} aria-live="polite">
              <div className="search-suggestion-panel">
                <span>Подходящие теги</span>
                <div>
                  {suggestedTags.map((tag) => <button type="button" key={tag} onClick={() => setQuery(tag)}>#{tag}</button>)}
                </div>
              </div>
            </div>
            <nav className="catalog-tabs" aria-label="Разделы каталога">
              <Link href="/servers"><span className="catalog-tab-icon"><Icon name="server" size={17}/></span><span>Серверы</span><Icon name="arrow" size={14}/></Link>
              <Link href="/bots"><span className="catalog-tab-icon"><Icon name="bot" size={17}/></span><span>Боты</span><Icon name="arrow" size={14}/></Link>
              <Link href="/partners"><span className="catalog-tab-icon"><Icon name="spark" size={17}/></span><span>Партнёры</span><Icon name="arrow" size={14}/></Link>
            </nav>
          </div>
        </section>

        <section className="stack container" id="servers">
          <StackBackdropIcon/>
          <div className="stack-copy"><span className="eyebrow">Подбор по формату</span><h2>Идеальный стек для вашего сервера</h2></div>
          <div className="community-selector">
            <span>Каталог для</span>
            <h3 key={currentFilter.id}>{currentFilter.title}</h3>
            <div className="filter-tabs">
              {filters.map((item) => <button key={item.id} aria-label={`Показать: ${item.title}`} className={filter === item.id ? "active" : ""} onClick={() => setFilter(item.id)}>{item.title}</button>)}
            </div>
          </div>
          <div className="stack-server-grid" key={filter}>
            {filteredServers.map((project) => <ProjectCard key={project.title} project={project} kind="Сервер"/>) }
            <Link href={`/servers?tag=${filter}`} className="stack-all-link">Весь каталог <Icon name="arrow" size={15}/></Link>
            </div>
        </section>

        <div id="bots"><Collection eyebrow="Растут прямо сейчас" title="Трендовые боты" projects={bots} kind="Бот"/></div>

        <TagStreams/>

        <section className="cta container" id="partners">
          <div><span className="eyebrow">Станьте частью каталога</span><h2>Добавьте свой сервер<br/>или бота в Foxity</h2><p>Покажите проект новой аудитории и следите за ростом в личном кабинете.</p></div>
          <div className="cta-actions"><Link href="/dashboard" className="primary-button">Добавить проект <Icon name="arrow"/></Link><Link href="/partners">Узнать больше</Link></div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><div><Link href="/" className="logo">FOXITY<span>.</span></Link><p>Каталог Discord-серверов и ботов.</p></div><div className="footer-links"><Link href="/servers">Серверы</Link><Link href="/bots">Боты</Link><Link href="/partners">Партнёры</Link><Link href="/support">Поддержка</Link></div><span className="copyright">© 2026 Foxity</span></div></footer>
    </>
  );
}
