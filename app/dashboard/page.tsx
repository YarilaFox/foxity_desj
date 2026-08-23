"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type AvailableServer = {
  title: string;
  icon: string;
  image: string;
  members: string;
};

const availableServers: AvailableServer[] = [
  { title: "Вишнёвая долина", icon: "https://cdn.discordapp.com/icons/1369331194767872030/14b7ef42b80b09c274c8813b417646cc.png?size=2048", image: "https://foxity.foxbot.su/backgrounds/pink.png", members: "2 480" },
  { title: "WheelShee", icon: "https://cdn.discordapp.com/icons/1260570268959637544/7c1aeaf30d9781a39d97ea558e05bd42.png?size=2048", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80", members: "1 920" },
  { title: "Discord Insider", icon: "https://cdn.discordapp.com/icons/1529113367791534272/62611bb36d1e89aa439245aa8e167d92.png?size=2048", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80", members: "864" },
  { title: "好きなキツネ", icon: "https://cdn.discordapp.com/icons/1449103222949150834/fb3be28f551ac27d58c397e2ca3a676b.png?size=2048", image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=80", members: "742" },
  { title: "Сервер Yarila", icon: "https://cdn.discordapp.com/icons/1531951462714703872/4209d43f5cb3b4b723517b95d7be1160.png?size=2048", image: "https://foxity.foxbot.su/backgrounds/orange.png", members: "318" },
  { title: "Foxity Lab", icon: "https://cdn.discordapp.com/icons/833381161950642206/18bd4df3ac5c887361030678e04503cf.png?size=2048", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80", members: "126" },
];

const tags = ["Общение", "Игры", "Anime", "Творчество", "Технологии", "Музыка", "Стриминг", "Знакомства", "Новости", "Обучение", "Озвучка", "Furry"];

function Icon({ name, size = 18 }: { name: "grid" | "server" | "bot" | "boost" | "exit" | "arrow" | "users" | "vote" | "eye" | "chevron"; size?: number }) {
  if (name === "users") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M125.18,156.94a64,64,0,1,0-82.36,0,100.23,100.23,0,0,0-39.49,32,12,12,0,0,0,19.35,14.2,76,76,0,0,1,122.64,0,12,12,0,0,0,19.36-14.2A100.33,100.33,0,0,0,125.18,156.94ZM44,108a40,40,0,1,1,40,40A40,40,0,0,1,44,108Zm206.1,97.67a12,12,0,0,1-16.78-2.57A76.31,76.31,0,0,0,172,172a12,12,0,0,1,0-24,40,40,0,1,0-10.3-78.67,12,12,0,1,1-6.16-23.19,64,64,0,0,1,57.64,110.8,100.23,100.23,0,0,1,39.49,32A12,12,0,0,1,250.1,205.67Z"/></svg>;
  if (name === "vote") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z"/></svg>;
  if (name === "boost") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z"/></svg>;
  if (name === "eye") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M251 123c-.4-.8-9.1-20.3-28.5-39.5C196.6 57.7 164 44 128 44S59.4 57.7 33.5 83.5C14.2 102.9 5.4 122.3 5 123.1a12 12 0 0 0 0 9.8c.4.8 9.1 20.3 28.5 39.6C59.4 198.3 92 212 128 212s68.6-13.7 94.5-39.5c19.4-19.4 28.1-38.8 28.5-39.6a12 12 0 0 0 0-9.8ZM128 188c-29.6 0-55.5-10.7-76.9-31.9A130 130 0 0 1 29.5 128a130 130 0 0 1 21.6-28.1C72.5 78.7 98.4 68 128 68s55.5 10.7 76.9 31.9a130 130 0 0 1 21.6 28.1 130 130 0 0 1-21.6 28.1C183.5 177.3 157.6 188 128 188Zm0-104a44 44 0 1 0 44 44 44 44 0 0 0-44-44Zm0 64a20 20 0 1 1 20-20 20 20 0 0 1-20 20Z"/></svg>;
  const common = { width:size, height:size, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:2, strokeLinecap:"round" as const, strokeLinejoin:"round" as const, "aria-hidden":true };
  if (name === "arrow") return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
  if (name === "chevron") return <svg {...common}><path d="m8 10 4 4 4-4"/></svg>;
  if (name === "grid") return <svg {...common}><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/></svg>;
  if (name === "server") return <svg {...common}><rect x="4" y="5" width="16" height="6" rx="2"/><path d="M8 8h.01"/><rect x="4" y="14" width="16" height="6" rx="2"/><path d="M8 17h.01"/></svg>;
  if (name === "bot") return <svg {...common}><rect x="5" y="7" width="14" height="12" rx="4"/><path d="M9 11h.01M15 11h.01M9 15h6M12 7V4"/></svg>;
  return <svg {...common}><path d="M9 5H5v14h4M14 8l4 4-4 4M18 12H9"/></svg>;
}

function ProfileSidebar() {
  return <aside className="dashboard-profile">
    <div className="dashboard-profile-cover"/><div className="dashboard-avatar">Y</div>
    <h2>Yarila</h2><span className="dashboard-role">Пользователь</span>
    <nav><Link href="/dashboard"><Icon name="grid"/>Обзор</Link><Link className="active" href="/dashboard"><Icon name="server"/>Добавить сервер</Link><Link href="/dashboard"><Icon name="bot"/>Добавить бота</Link><Link href="/dashboard"><Icon name="boost"/>Бусты</Link></nav>
    <Link className="dashboard-logout" href="/"><Icon name="exit"/>Выйти</Link>
  </aside>;
}

function ServerChoiceCard({ server, onSelect }: { server: AvailableServer; onSelect: () => void }) {
  return <article className="dashboard-choice-card">
    <div className="dashboard-choice-cover" style={{backgroundImage:`linear-gradient(180deg,transparent,#151516),url(${server.image})`}}/>
    <div className="dashboard-choice-body"><img src={server.icon} alt=""/><div><h3>{server.title}</h3><p>Готов к добавлению в каталог</p></div><button type="button" onClick={onSelect}>Выбрать <Icon name="arrow" size={15}/></button></div>
  </article>;
}

function ServerPreview({ server }: { server: AvailableServer }) {
  return <article className="dashboard-example-card">
    <div className="dashboard-example-cover" style={{backgroundImage:`linear-gradient(180deg,transparent,#111112),url(${server.image})`}}/>
    <div className="dashboard-example-body"><img src={server.icon} alt=""/><div className="dashboard-example-title"><h3>{server.title}</h3><span><Icon name="boost" size={10}/>1X</span></div><p>Краткое описание появится здесь и сразу покажет, как сервер увидят в каталоге.</p><div className="dashboard-example-stats"><span><Icon name="users" size={14}/>{server.members}</span><span><Icon name="vote" size={12}/>0</span></div><div className="dashboard-example-actions"><button type="button"><Icon name="eye" size={15}/>Детали</button><button type="button"><Icon name="boost" size={15}/>Войти</button></div></div>
  </article>;
}

export default function DashboardPage() {
  const [selected, setSelected] = useState<AvailableServer | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  function toggleTag(tag: string) {
    setSelectedTags((current) => current.includes(tag) ? current.filter((item) => item !== tag) : current.length < 7 ? [...current, tag] : current);
  }

  function submit(event: FormEvent) { event.preventDefault(); }

  return <div className="dashboard-page container">
    <ProfileSidebar/>
    <main className="dashboard-content">
      <header className="dashboard-content-header">
        <div><span>{selected ? "Настройка" : "Новый проект"}</span><h1>{selected ? "Настройте карточку сервера" : "Добавьте сервер в Foxity"}</h1><p>{selected ? "Заполните данные и сразу проверяйте будущий вид карточки." : "Выберите сервер, которым вы управляете, — всё остальное настроим следующим шагом."}</p></div>
        <aside><strong>Как это работает</strong><p>Выберите сервер, добавьте описание и теги. После проверки карточка появится в каталоге.</p></aside>
      </header>

      {!selected ? <section className="dashboard-selection"><div className="dashboard-section-title"><span>Шаг 1 из 2</span><h2>Выберите сервер</h2></div><div className="dashboard-choice-grid">{availableServers.map((server) => <ServerChoiceCard key={server.title} server={server} onSelect={() => setSelected(server)}/>)}</div></section> : <>
        <section className="dashboard-selected-overview"><div><span>Предпросмотр карточки</span><h2>{selected.title}</h2><p>Так сервер будет выглядеть для посетителей каталога. Текст обновится после заполнения формы.</p><button type="button" onClick={() => setSelected(null)}>Изменить выбор</button></div><ServerPreview server={selected}/></section>
        <form className="dashboard-server-form" onSubmit={submit}>
          <div className="dashboard-form-heading"><div><span>Шаг 2 из 2</span><h2>Настройки публикации</h2></div><p>Обязательные поля отмечены точкой.</p></div>
          <div className="dashboard-form-grid"><label><span>Краткое описание <b>•</b></span><input maxLength={100} placeholder="Например: уютное игровое сообщество"/></label><label><span>Ссылка-приглашение <b>•</b></span><input placeholder="https://discord.gg/your-invite"/></label><label><span>Webhook URL для UP</span><input placeholder="https://your-domain/webhook"/></label><label><span>Webhook Secret</span><input placeholder="my-foxity-up-secret"/></label></div>
          <details className="dashboard-tags"><summary><span><strong>Теги сервера</strong><small>{selectedTags.length ? `Выбрано ${selectedTags.length} из 7` : "Можно заполнить позже"}</small></span><Icon name="chevron" size={18}/></summary><div>{tags.map((tag) => <button type="button" key={tag} className={selectedTags.includes(tag) ? "active" : ""} onClick={() => toggleTag(tag)}>{tag}</button>)}</div></details>
          <label className="dashboard-full-description"><span>Полное описание (Markdown)</span><textarea maxLength={2000} placeholder="Расскажите о своём сервере подробнее…"/></label>
          <button className="dashboard-publish" type="submit">Отправить на проверку <Icon name="arrow" size={17}/></button>
        </form>
      </>}
    </main>
  </div>;
}
