import Link from 'next/link'

export default function Home() {
  return (
    <>
      <header>
        <div className="container">
          <strong>SolarMatch RO</strong>
          <nav>
            <Link href="/installatori">Instalatori</Link>
            <Link href="/cerere">Cere ofertă</Link>
            <Link href="/action-plan">Plan</Link>
          </nav>
        </div>
      </header>
      <section className="hero">
        <div className="container">
          <h1>Găsește instalatori solari verificați</h1>
          <p>România are nevoie de zeci de mii de instalatori până în 2030. Proprietarii caută oferte, instalatorii au loc limitat. Conectăm cererea cu oferta locală.</p>
          <br />
          <Link href="/cerere" className="btn">Primește oferte</Link>
        </div>
      </section>
      <main className="container">
        <div className="grid">
          <div className="card"><h3>Leaduri calificate</h3><p>Formular scurt → 2-3 instalatori din județul tău.</p></div>
          <div className="card"><h3>Pentru instalatori</h3><p>Primești leaduri plătite, fără cold calling.</p></div>
          <div className="card"><h3>Profit</h3><p>150-300 RON/lead sau % din contract.</p></div>
        </div>
      </main>
    </>
  )
}
