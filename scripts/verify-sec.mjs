// Compara as séries de receita de src/data com os dados oficiais da SEC (API XBRL "companyfacts").
// Uso: node scripts/verify-sec.mjs   (precisa de rede; User-Agent genérico)
import { writeFileSync } from 'node:fs'
const CIK = { tesla: 1318605, amazon: 1018724, nvidia: 1045810, apple: 320193, google: 1652044, meta: 1326801, microsoft: 789019, netflix: 1065280, airbnb: 1559720, uber: 1543151, 'mercado-livre': 1099590 }
const TAGS = ['Revenues', 'RevenueFromContractWithCustomerExcludingAssessedTax', 'SalesRevenueNet']
const out = {}
for (const [slug, cik] of Object.entries(CIK)) {
  const r = await fetch(`https://data.sec.gov/api/xbrl/companyfacts/CIK${String(cik).padStart(10, '0')}.json`, { headers: { 'user-agent': 'marco-zero-data-check research@example.org' } })
  if (!r.ok) { console.log(slug, 'HTTP', r.status); continue }
  const j = await r.json()
  const porAno = {}
  for (const tag of TAGS) {
    for (const f of j.facts['us-gaap']?.[tag]?.units?.USD ?? []) {
      if (f.form !== '10-K' || !f.start) continue
      const dias = (new Date(f.end) - new Date(f.start)) / 864e5
      if (dias < 350 || dias > 380) continue
      const ano = +f.end.slice(0, 4)
      porAno[ano] = Math.max(porAno[ano] ?? 0, f.val / 1e9)
    }
  }
  out[slug] = porAno
  console.log(slug, Object.entries(porAno).map(([a, v]) => `${a}:${v.toFixed(1)}`).join(' '))
  await new Promise((r) => setTimeout(r, 400))
}
writeFileSync(process.env.OUT ?? '/dev/null', JSON.stringify(out))
