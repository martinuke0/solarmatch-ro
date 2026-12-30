'use client'
import { useState } from 'react'

export default function Cerere() {
  const [sent, setSent] = useState(false)
  if (sent) return <div className="container"><h1>Cerere trimisă!</h1><p>Instalatorii din zona ta te contactează în 48h.</p></div>
  return (
    <div className="container">
      <h1>Cere ofertă solară</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} style={{maxWidth:500}}>
        <label>Județ</label>
        <select required>
          <option>Cluj</option>
          <option>Iași</option>
          <option>Timiș</option>
          <option>București</option>
          <option>Altele</option>
        </select>
        <label>Consum lunar estimat (kWh)</label>
        <input type="number" placeholder="ex: 350" />
        <label>Tip acoperiș</label>
        <select>
          <option>Tablă</option>
          <option>Țiglă</option>
          <option>Plat</option>
        </select>
        <label>Telefon</label>
        <input type="tel" required />
        <button className="btn" type="submit">Trimite</button>
      </form>
    </div>
  )
}
