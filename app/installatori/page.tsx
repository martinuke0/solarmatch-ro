const installers = [
  { id: 1, name: 'Solar Cluj', city: 'Cluj-Napoca', rating: 4.8, projects: 120, priceRange: '4500-6500 RON/kW' },
  { id: 2, name: 'EcoSun Iași', city: 'Iași', rating: 4.7, projects: 85, priceRange: '4200-6000 RON/kW' },
  { id: 3, name: 'GreenRoof Timiș', city: 'Timișoara', rating: 4.9, projects: 200, priceRange: '4800-6800 RON/kW' },
]

export default function Installatori() {
  return (
    <div className="container">
      <h1>Instalatori parteneri</h1>
      <div className="grid">
        {installers.map(i => (
          <div key={i.id} className="card">
            <h3>{i.name}</h3>
            <p>Oraș: {i.city}</p>
            <p>Proiecte: {i.projects}</p>
            <p>Preț estimativ: {i.priceRange}</p>
            <p>⭐ {i.rating}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
