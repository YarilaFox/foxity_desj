import Link from "next/link";

export default function CatalogPage({ title, description }: { title: string; description: string }) {
  return (
    <main className="catalog-page">
      <div className="catalog-page-card">
        <Link href="/" className="logo">FOXITY<span>.</span></Link>
        <span className="eyebrow">Раздел каталога</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link href="/" className="primary-button">← На главную</Link>
      </div>
    </main>
  );
}
