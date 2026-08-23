import Link from "next/link";
import { notFound } from "next/navigation";

const server = {
  id: "1260570268959637544",
  title: "МАЙНКРАФТ СНГ",
  discordTag: "MCIS",
  summary: "Русскоязычное Minecraft-сообщество для игры, общения и новых знакомств.",
  icon: "https://cdn.discordapp.com/icons/1260570268959637544/7c1aeaf30d9781a39d97ea558e05bd42.png?size=2048",
  cover: "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=1800&q=85",
  members: "5 671",
  online: "854",
  votes: "4",
  boost: "1X",
  owner: "Novesom",
  created: "22.08.2026",
  tags: ["Minecraft", "Общение", "Игры", "Знакомства"],
};

function Icon({ name, size = 18 }: { name: "users" | "online" | "vote" | "boost" | "arrow" | "share" | "flag"; size?: number }) {
  if (name === "users") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M125.18,156.94a64,64,0,1,0-82.36,0,100.23,100.23,0,0,0-39.49,32,12,12,0,0,0,19.35,14.2,76,76,0,0,1,122.64,0,12,12,0,0,0,19.36-14.2A100.33,100.33,0,0,0,125.18,156.94ZM44,108a40,40,0,1,1,40,40A40,40,0,0,1,44,108Z"/></svg>;
  if (name === "vote") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z"/></svg>;
  if (name === "boost") return <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z"/></svg>;
  const common = { width:size, height:size, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:2, strokeLinecap:"round" as const, strokeLinejoin:"round" as const, "aria-hidden":true };
  if (name === "online") return <svg {...common}><path d="M4 18V8M10 18V4M16 18v-7M22 18V6"/></svg>;
  if (name === "share") return <svg {...common}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg>;
  if (name === "flag") return <svg {...common}><path d="M5 21V4M5 5h11l-1.5 3L16 11H5"/></svg>;
  return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
}

export function generateStaticParams() {
  return [{ id: server.id }];
}

export const dynamicParams = false;

export default async function ServerDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id !== server.id) notFound();

  return <div className="server-detail-page">
    <header className="servers-header container"><Link href="/" className="servers-brand"><span>FOXITY</span><b>.SERVERS</b></Link><nav aria-label="Основная навигация"><Link className="active" href="/servers">Серверы</Link><Link href="/bots">Боты</Link><Link href="/partners">Партнёры</Link></nav><div className="servers-header-actions"><Link href="/dashboard">+&nbsp; Добавить</Link><button type="button">Yarila</button></div></header>

    <main className="server-detail-main container">
      <section className="server-detail-hero" style={{ backgroundImage:`linear-gradient(90deg,rgba(8,8,9,.96) 4%,rgba(8,8,9,.72) 58%,rgba(8,8,9,.38)),url(${server.cover})` }}>
        <img className="server-detail-avatar" src={server.icon} alt=""/>
        <div className="server-detail-intro"><div className="server-detail-title"><h1>{server.title}</h1><span>{server.discordTag}</span></div><p>{server.summary}</p></div>
        <div className="server-detail-actions"><button className="server-vote-button" type="button"><Icon name="vote" size={16}/>Голосовать</button><button className="server-join-button" type="button">Присоединиться<Icon name="arrow" size={16}/></button></div>
      </section>

      <div className="server-detail-layout">
        <div className="server-detail-content">
          <section className="server-about-section"><span className="server-detail-eyebrow">Описание</span><h2>Место, где легко найти своих</h2><p>Здесь ты найдёшь компанию для игры, новых друзей и единомышленников. Можно пообщаться, найти тиммейтов и просто приятно провести время.</p><p>Сообщество объединяет игроков Minecraft из России и СНГ, регулярно проводит события и помогает новичкам быстро освоиться.</p></section>

          <section className="server-activity-section">
            <div className="server-activity-heading"><div><span className="server-detail-eyebrow">Последние 7 дней</span><h2>Активность сообщества</h2></div><div className="activity-current"><span><i className="members-dot"/>Участники <b>{server.members}</b></span><span><i className="online-dot-detail"/>Онлайн <b>{server.online}</b></span></div></div>
            <svg className="server-activity-chart" viewBox="0 0 760 250" role="img" aria-label="Динамика участников и онлайна за семь дней">
              <defs><linearGradient id="members-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff6508" stopOpacity=".28"/><stop offset="1" stopColor="#ff6508" stopOpacity="0"/></linearGradient></defs>
              <g className="chart-grid"><path d="M28 38H734M28 100H734M28 162H734M28 224H734"/></g>
              <path className="members-area" d="M28 102C115 98 161 93 235 89S365 80 444 75 589 62 734 55V224H28Z"/>
              <path className="members-line" d="M28 102C115 98 161 93 235 89S365 80 444 75 589 62 734 55"/>
              <path className="online-line" d="M28 204C118 198 168 195 235 188S370 182 444 170 605 160 734 145"/>
              <g className="chart-days"><text x="28" y="244">ПН</text><text x="145" y="244">ВТ</text><text x="262" y="244">СР</text><text x="379" y="244">ЧТ</text><text x="496" y="244">ПТ</text><text x="613" y="244">СБ</text><text x="720" y="244">ВС</text></g>
            </svg>
          </section>
        </div>

        <aside className="server-detail-facts">
          <div className="server-facts-header"><span className="server-detail-eyebrow">Главное</span><h2>Всё о проекте</h2></div>
          <div className="server-fact-metrics"><div><Icon name="users" size={17}/><span>Участники<b>{server.members}</b></span></div><div><Icon name="online" size={17}/><span>Онлайн<b>{server.online}</b></span></div><div><Icon name="vote" size={16}/><span>Голоса<b>{server.votes}</b></span></div><div><Icon name="boost" size={16}/><span>Буст<b>{server.boost}</b></span></div></div>
          <div className="server-fact-tags"><span>Направления</span><div>{server.tags.map(tag=><b key={tag}>{tag}</b>)}</div></div>
          <dl><div><dt>Discord-тег</dt><dd>{server.discordTag}</dd></div><div><dt>Владелец</dt><dd>{server.owner}</dd></div><div><dt>Создан</dt><dd>{server.created}</dd></div></dl>
          <div className="server-fact-actions"><button type="button"><Icon name="share" size={16}/>Поделиться</button><button type="button"><Icon name="flag" size={16}/>Пожаловаться</button></div>
        </aside>
      </div>
    </main>

    <footer className="footer"><div className="container footer-inner"><div><Link href="/" className="logo">FOXITY<span>.</span></Link><p>Каталог Discord-серверов и ботов.</p></div><div className="footer-links"><Link href="/servers">Серверы</Link><Link href="/bots">Боты</Link><Link href="/partners">Партнёры</Link></div><span className="copyright">© 2026 Foxity</span></div></footer>
  </div>;
}
