// Compares the revenue series in src/data with official SEC data (XBRL "companyfacts" API).
// Usage: node scripts/verify-sec.mjs   (needs network; generic User-Agent)
import { writeFileSync } from 'node:fs'

const CIK = {
  tesla: 1318605,
  amazon: 1018724,
  nvidia: 1045810,
  apple: 320193,
  google: 1652044,
  meta: 1326801,
  microsoft: 789019,
  netflix: 1065280,
  airbnb: 1559720,
  uber: 1543151,
  'mercado-livre': 1099590,
}
const TAGS = ['Revenues', 'RevenueFromContractWithCustomerExcludingAssessedTax', 'SalesRevenueNet']
const output = {}

for (const [slug, cik] of Object.entries(CIK)) {
  const response = await fetch(
    `https://data.sec.gov/api/xbrl/companyfacts/CIK${String(cik).padStart(10, '0')}.json`,
    {
      headers: { 'user-agent': 'marco-zero-data-check research@example.org' },
    },
  )
  if (!response.ok) {
    console.log(slug, 'HTTP', response.status)
    continue
  }
  const json = await response.json()
  const byYear = {}
  for (const tag of TAGS) {
    for (const fact of json.facts['us-gaap']?.[tag]?.units?.USD ?? []) {
      if (fact.form !== '10-K' || !fact.start) continue
      const days = (new Date(fact.end) - new Date(fact.start)) / 864e5
      if (days < 350 || days > 380) continue
      const year = +fact.end.slice(0, 4)
      byYear[year] = Math.max(byYear[year] ?? 0, fact.val / 1e9)
    }
  }
  output[slug] = byYear
  console.log(
    slug,
    Object.entries(byYear)
      .map(([year, value]) => `${year}:${value.toFixed(1)}`)
      .join(' '),
  )
  await new Promise((resolve) => setTimeout(resolve, 400))
}
writeFileSync(process.env.OUT ?? '/dev/null', JSON.stringify(output))
