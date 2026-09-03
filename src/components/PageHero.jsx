export default function PageHero({ kicker, title, subtitle }) {
  return (
    <header className="page-hero">
      <div className="container">
        <span className="kicker">{kicker}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </header>
  );
}
