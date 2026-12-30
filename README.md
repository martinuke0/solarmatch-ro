# SolarMatch RO

Lead generation + matching platform for solar installers in Romania.

## Problema
- Boom masiv de prosumatori și parcuri solare.
- Deficit de instalatori autorizați (zeci de mii de joburi până în 2030).
- Proprietarii de case caută oferte, instalatorii au capacitate limitată.

## Soluția
Proprietarul completează formular simplu (consum, acoperiș, județ) → platforma trimite lead calificat la 2-3 instalatori locali → comision pe lead sau pe contract semnat.

## Model de profit
- 150-300 RON per lead calificat, sau
- 3-5% din valoarea contractului (median ~15-25k RON pentru casă).
- Abonament lunar pentru instalatori (199 RON).

## Plan de acțiune
1. Săptămâna 1: Vorbește cu 5 instalatori din Cluj/București/Timișoara. Confirmă preț pe lead.
2. Săptămâna 2: Deploy + formular + 10 instalatori listați.
3. Luna 1: Ads Facebook + Google "panouri solare [oraș]" → primele 20 leaduri.
4. Validare: 30% conversion lead → ofertă, 10% → contract = profit.

## Arhitectură
Next.js simplu, deploy Vercel, date mock → Supabase când scalezi.
KISS, reutilizabil, enterprise-ready pe structură (TypeScript, clean components).

## Start
```bash
npm install
npm run dev
```
