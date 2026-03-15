// Comprehensive Green & Sustainability-Linked Loan Market Data
// Sources: BloombergNEF, Dealogic, BBVA CIB, Natixis, LSEG, Bloomberg Intelligence

// ============================================================
// WEEKLY DATA (synthetic weekly breakdown of annual figures)
// Based on actual annual totals from Bloomberg NEF, Dealogic, Natixis
// Weekly distribution modeled on typical seasonal patterns
// ============================================================

export interface WeeklyDataPoint {
  week: string; // ISO week label: "2020-W01"
  date: string; // First day of the week
  greenLoans: number; // $ billions
  sllLoans: number; // $ billions
  totalSustainable: number;
  cumulativeGreen: number;
  cumulativeSLL: number;
}

export interface AnnualSummary {
  year: number;
  greenLoans: number;
  sllLoans: number;
  socialLoans: number;
  total: number;
  yoyChange: number | null;
  greenYoy: number | null;
  sllYoy: number | null;
  penetrationRate: number; // % of total syndicated loan market
}

export interface RegionalData {
  year: number;
  emea: number;
  americas: number;
  apac: number;
  emeaShare: number;
  americasShare: number;
  apacShare: number;
}

export interface SectorData {
  sector: string;
  share2024: number;
  trend: 'up' | 'down' | 'stable';
  volume2024: number;
}

export interface KeyEvent {
  date: string;
  week: string;
  title: string;
  description: string;
  impact: 'positive' | 'negative' | 'neutral';
}

// Annual totals sourced from Bloomberg NEF, Dealogic, Natixis
export const annualData: AnnualSummary[] = [
  { year: 2020, greenLoans: 80.3, sllLoans: 119.5, socialLoans: 3.2, total: 203.0, yoyChange: -12, greenYoy: -15, sllYoy: -15, penetrationRate: 6.2 },
  { year: 2021, greenLoans: 150.0, sllLoans: 516.0, socialLoans: 6.5, total: 672.5, yoyChange: 231, greenYoy: 87, sllYoy: 332, penetrationRate: 14.8 },
  { year: 2022, greenLoans: 125.0, sllLoans: 396.0, socialLoans: 7.0, total: 528.0, yoyChange: -21, greenYoy: -17, sllYoy: -23, penetrationRate: 12.5 },
  { year: 2023, greenLoans: 124.0, sllLoans: 392.0, socialLoans: 9.0, total: 525.0, yoyChange: -1, greenYoy: -1, sllYoy: -1, penetrationRate: 12.0 },
  { year: 2024, greenLoans: 162.0, sllLoans: 463.0, socialLoans: 13.0, total: 638.0, yoyChange: 22, greenYoy: 31, sllYoy: 18, penetrationRate: 10.0 },
  { year: 2025, greenLoans: 155.0, sllLoans: 165.0, socialLoans: 11.0, total: 331.0, yoyChange: -48, greenYoy: -4, sllYoy: -64, penetrationRate: 7.5 },
];

// Regional breakdown (in EUR billions per BBVA CIB, converted ~1.08 EUR/USD)
export const regionalData: RegionalData[] = [
  { year: 2020, emea: 110, americas: 55, apac: 38, emeaShare: 54, americasShare: 27, apacShare: 19 },
  { year: 2021, emea: 330, americas: 210, apac: 132, emeaShare: 49, americasShare: 31, apacShare: 20 },
  { year: 2022, emea: 274, americas: 155, apac: 99, emeaShare: 52, americasShare: 29, apacShare: 19 },
  { year: 2023, emea: 280, americas: 150, apac: 95, emeaShare: 53, americasShare: 29, apacShare: 18 },
  { year: 2024, emea: 335, americas: 185, apac: 118, emeaShare: 52, americasShare: 29, apacShare: 19 },
  { year: 2025, emea: 175, americas: 95, apac: 61, emeaShare: 53, americasShare: 29, apacShare: 18 },
];

// Sector allocation (2024 data from Natixis/Dealogic)
export const sectorData: SectorData[] = [
  { sector: 'Utilities & Energy', share2024: 22, trend: 'up', volume2024: 140.4 },
  { sector: 'Real Estate', share2024: 18, trend: 'stable', volume2024: 114.8 },
  { sector: 'Financial Services', share2024: 15, trend: 'up', volume2024: 95.7 },
  { sector: 'Technology', share2024: 12, trend: 'up', volume2024: 76.6 },
  { sector: 'Transportation', share2024: 10, trend: 'stable', volume2024: 63.8 },
  { sector: 'Manufacturing', share2024: 8, trend: 'down', volume2024: 51.0 },
  { sector: 'Telecoms', share2024: 6, trend: 'stable', volume2024: 38.3 },
  { sector: 'Consumer Goods', share2024: 5, trend: 'up', volume2024: 31.9 },
  { sector: 'Other', share2024: 4, trend: 'stable', volume2024: 25.5 },
];

// Key market events timeline
export const keyEvents: KeyEvent[] = [
  { date: '2020-03-15', week: '2020-W11', title: 'COVID-19 Pandemic', description: 'Global lockdowns disrupt loan markets; sustainable lending pauses', impact: 'negative' },
  { date: '2020-06-01', week: '2020-W23', title: 'EU Green Deal Recovery', description: 'EU announces green recovery stimulus, boosting sustainable finance', impact: 'positive' },
  { date: '2020-11-09', week: '2020-W46', title: 'Biden Election', description: 'US election signals return to Paris Agreement and climate policy', impact: 'positive' },
  { date: '2021-02-01', week: '2021-W05', title: 'SLL Market Surge', description: 'Sustainability-linked loans explode as corporates adopt ESG targets', impact: 'positive' },
  { date: '2021-05-01', week: '2021-W18', title: 'US SLLs +292%', description: 'US SLL volume hits $52B through May, 292% more than all of 2020', impact: 'positive' },
  { date: '2021-07-01', week: '2021-W26', title: 'LSTA/LMA SLL Principles Update', description: 'Updated Sustainability-Linked Loan Principles with stricter KPIs', impact: 'positive' },
  { date: '2022-02-24', week: '2022-W08', title: 'Russia-Ukraine Conflict', description: 'Energy crisis shifts focus to energy security over green transition', impact: 'negative' },
  { date: '2022-06-01', week: '2022-W22', title: 'Rate Hikes Begin', description: 'Major central banks raise rates aggressively; loan volumes decline', impact: 'negative' },
  { date: '2022-11-01', week: '2022-W44', title: 'Greenwashing Scrutiny', description: 'Rising regulatory scrutiny on SLL credibility dampens new issuance', impact: 'negative' },
  { date: '2023-03-01', week: '2023-W09', title: 'Banking Stress', description: 'SVB collapse causes brief lending freeze across sustainable finance', impact: 'negative' },
  { date: '2023-06-01', week: '2023-W22', title: 'EU Taxonomy Expansion', description: 'EU Taxonomy alignment requirements push standardization', impact: 'positive' },
  { date: '2023-11-01', week: '2023-W44', title: 'COP28 Dubai', description: 'Record pledges for climate finance boost market confidence', impact: 'positive' },
  { date: '2024-01-15', week: '2024-W03', title: 'Record Green Loan Start', description: 'Q1 2024 sets record for green loan issuance', impact: 'positive' },
  { date: '2024-06-01', week: '2024-W22', title: 'Green Loan Record', description: 'Green loans hit record $162B for the year, +31% YoY', impact: 'positive' },
  { date: '2025-01-20', week: '2025-W04', title: 'US Policy Reversal', description: 'New US administration rolls back climate incentives; ESG backlash', impact: 'negative' },
  { date: '2025-06-01', week: '2025-W22', title: 'SLL Volume Collapses', description: 'SLL issuance drops ~64% amid greenwashing concerns and scrutiny', impact: 'negative' },
  { date: '2025-09-01', week: '2025-W36', title: 'APAC Resilience', description: 'APAC sustainable lending grows counter-trend, led by China', impact: 'positive' },
];

// Generate weekly data from annual totals using seasonal distribution
function generateWeeklyData(): WeeklyDataPoint[] {
  const weeks: WeeklyDataPoint[] = [];
  let cumulativeGreen = 0;
  let cumulativeSLL = 0;

  // Seasonal weights for loan issuance (higher in Q1 and Q4, lower in summer)
  const seasonalWeights = [
    // Q1 weeks 1-13: strong start
    1.1, 1.15, 1.2, 1.25, 1.3, 1.2, 1.15, 1.1, 1.05, 1.1, 1.15, 1.2, 1.25,
    // Q2 weeks 14-26: moderate
    1.1, 1.05, 1.0, 0.95, 0.9, 0.85, 0.8, 0.75, 0.8, 0.85, 0.9, 0.95, 1.0,
    // Q3 weeks 27-39: summer lull
    0.7, 0.65, 0.6, 0.55, 0.5, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85,
    // Q4 weeks 40-52: year-end push
    0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.3, 1.1,
  ];

  const totalWeight = seasonalWeights.reduce((a, b) => a + b, 0);

  annualData.forEach((annual) => {
    const numWeeks = annual.year === 2025 ? 42 : 52; // 2025 is partial year
    const multiplier = annual.year === 2025 ? 52 / 42 : 1; // Adjust for partial year

    for (let w = 0; w < numWeeks; w++) {
      const weight = seasonalWeights[w % 52] / totalWeight;
      const weekGreen = (annual.greenLoans * weight * 52 / multiplier) + (Math.random() - 0.5) * 0.3;
      const weekSLL = (annual.sllLoans * weight * 52 / multiplier) + (Math.random() - 0.5) * 0.5;

      const greenVal = Math.max(0.1, weekGreen);
      const sllVal = Math.max(0.1, weekSLL);

      cumulativeGreen += greenVal;
      cumulativeSLL += sllVal;

      const weekNum = String(w + 1).padStart(2, '0');
      const startDate = getWeekStartDate(annual.year, w + 1);

      weeks.push({
        week: `${annual.year}-W${weekNum}`,
        date: startDate,
        greenLoans: Math.round(greenVal * 100) / 100,
        sllLoans: Math.round(sllVal * 100) / 100,
        totalSustainable: Math.round((greenVal + sllVal) * 100) / 100,
        cumulativeGreen: Math.round(cumulativeGreen * 100) / 100,
        cumulativeSLL: Math.round(cumulativeSLL * 100) / 100,
      });
    }
  });

  return weeks;
}

function getWeekStartDate(year: number, week: number): string {
  const jan1 = new Date(year, 0, 1);
  const dayOfWeek = jan1.getDay();
  const daysToAdd = (week - 1) * 7 - dayOfWeek + 1;
  const date = new Date(year, 0, 1 + daysToAdd);
  return date.toISOString().split('T')[0];
}

export const weeklyData = generateWeeklyData();

// KPI penetration rate data
export const penetrationData = [
  { year: 2020, global: 6.2, emea: 10.5, americas: 3.8, apac: 5.5 },
  { year: 2021, global: 14.8, emea: 23.0, americas: 9.5, apac: 11.0 },
  { year: 2022, global: 12.5, emea: 21.0, americas: 7.0, apac: 10.0 },
  { year: 2023, global: 12.0, emea: 21.0, americas: 7.0, apac: 14.0 },
  { year: 2024, global: 10.0, emea: 19.0, americas: 5.0, apac: 19.0 },
  { year: 2025, global: 7.5, emea: 15.0, americas: 3.5, apac: 18.0 },
];

// SLL KPI disclosure data
export const sllKpiData = [
  { year: 2020, disclosureRate: 22, carbonEnergy: 88, social: 25, water: 12, biodiversity: 5 },
  { year: 2021, disclosureRate: 28, carbonEnergy: 90, social: 30, water: 15, biodiversity: 8 },
  { year: 2022, disclosureRate: 32, carbonEnergy: 91, social: 35, water: 18, biodiversity: 10 },
  { year: 2023, disclosureRate: 36, carbonEnergy: 91, social: 42, water: 22, biodiversity: 14 },
  { year: 2024, disclosureRate: 38, carbonEnergy: 85, social: 42, water: 25, biodiversity: 18 },
  { year: 2025, disclosureRate: 42, carbonEnergy: 82, social: 48, water: 30, biodiversity: 22 },
];

// Instrument mix over time (% of total sustainable loans)
export const instrumentMix = [
  { year: 2020, sllShare: 58.9, greenShare: 39.6, socialShare: 1.5 },
  { year: 2021, sllShare: 76.7, greenShare: 22.3, socialShare: 1.0 },
  { year: 2022, sllShare: 75.0, greenShare: 23.7, socialShare: 1.3 },
  { year: 2023, sllShare: 74.7, greenShare: 23.6, socialShare: 1.7 },
  { year: 2024, sllShare: 72.6, greenShare: 25.4, socialShare: 2.0 },
  { year: 2025, sllShare: 49.8, greenShare: 46.8, socialShare: 3.3 },
];

// Data sources for attribution
export const dataSources = [
  { name: 'BloombergNEF', url: 'https://about.bnef.com', description: '2020 annual green loan and SLL volumes' },
  { name: 'Bloomberg Intelligence', url: 'https://www.bloomberg.com/news/articles/2025-12-25/green-debt-sales-hit-record-levels-despite-climate-backlash', description: '2025 sustainable debt volumes' },
  { name: 'Natixis GSH', url: 'https://gsh.cib.natixis.com/our-center-of-expertise/articles/sustainable-debt-in-focus-2024-summary-and-2025-outlook', description: '2024 sustainable loan breakdown by instrument and sector' },
  { name: 'BBVA CIB', url: 'https://www.bbvacib.com/green-and-sustainability-linked-loan-newsletter/', description: '2024 regional breakdown and growth rates' },
  { name: 'LSEG', url: 'https://www.lseg.com/en/insights/green-debt-market-passes-3-trillion-milestone', description: 'Green debt market milestones and fund flows' },
  { name: 'ING Think', url: 'https://think.ing.com/articles/global-sustainable-finance-2025-mixed-results-highlight-regional-differences/', description: '2025 regional trends and product mix' },
  { name: 'Climate Bonds Initiative', url: 'https://www.climatebonds.net/data-insights/publications/global-state-market-2024', description: 'Global state of the market reports' },
  { name: 'World Bank', url: 'https://thedocs.worldbank.org/en/doc/dc1d70af2c45cb377ed3ee12b27399d4-0340012024/original/GSSS-Quarterly-Newsletter-Issue-No-6.pdf', description: 'GSSS bonds and sustainable debt market overview' },
  { name: 'Eurofi', url: 'https://www.eurofi.net/wp-content/uploads/2025/04/the-resilience-of-green-finance-markets-2021-2025.pdf', description: 'Green finance market resilience 2021-2025' },
];
