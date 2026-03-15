import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  TrendingUp, TrendingDown, Minus, Leaf, DollarSign, Globe2, BarChart3,
  Calendar, Info, Sun, Moon, ChevronDown, ArrowUpRight, ArrowDownRight
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend,
  Tooltip as RechartsTooltip, ReferenceLine, ComposedChart
} from "recharts";
import {
  annualData, regionalData, sectorData, keyEvents, weeklyData,
  penetrationData, instrumentMix, sllKpiData, dataSources
} from "@/lib/marketData";
import { PerplexityAttribution } from "@/components/PerplexityAttribution";

const COLORS = {
  green: "hsl(152, 60%, 32%)",
  greenLight: "hsl(152, 55%, 42%)",
  greenFaded: "hsl(152, 40%, 80%)",
  teal: "hsl(190, 65%, 40%)",
  tealLight: "hsl(190, 60%, 52%)",
  amber: "hsl(36, 80%, 52%)",
  purple: "hsl(262, 50%, 52%)",
  coral: "hsl(12, 72%, 52%)",
  slate: "hsl(200, 10%, 55%)",
};

const CHART_COLORS = [COLORS.green, COLORS.teal, COLORS.amber, COLORS.purple, COLORS.coral];

function formatBillions(val: number): string {
  return `$${val.toFixed(0)}B`;
}

function KpiCard({ title, value, change, icon: Icon, suffix = "", prefix = "$" }: {
  title: string; value: number; change: number | null; icon: any; suffix?: string; prefix?: string;
}) {
  return (
    <Card data-testid={`kpi-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{title}</span>
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold tabular-nums">
            {prefix}{typeof value === 'number' ? value.toFixed(0) : value}{suffix}
          </span>
          {change !== null && (
            <span className={`flex items-center text-xs font-medium tabular-nums ${
              change > 0 ? "text-emerald-600 dark:text-emerald-400" :
              change < 0 ? "text-red-500 dark:text-red-400" :
              "text-muted-foreground"
            }`}>
              {change > 0 ? <ArrowUpRight className="h-3 w-3" /> :
               change < 0 ? <ArrowDownRight className="h-3 w-3" /> :
               <Minus className="h-3 w-3" />}
              {change > 0 ? "+" : ""}{change}%
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-sm">
      <p className="font-medium mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-muted-foreground">{entry.name}:</span>
          <span className="font-medium tabular-nums">${entry.value?.toFixed(1)}B</span>
        </div>
      ))}
    </div>
  );
}

function PercentTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-sm">
      <p className="font-medium mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-muted-foreground">{entry.name}:</span>
          <span className="font-medium tabular-nums">{entry.value?.toFixed(1)}%</span>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [isDark, setIsDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  const toggleDark = () => {
    setIsDark(prev => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  // Set initial dark mode class
  useMemo(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const filteredWeekly = useMemo(() => {
    if (yearFilter === "all") return weeklyData;
    return weeklyData.filter(w => w.week.startsWith(yearFilter));
  }, [yearFilter]);

  // Current year data (latest complete or partial)
  const latestYear = annualData[annualData.length - 1];
  const previousYear = annualData[annualData.length - 2];

  // Stacked bar data for annual volumes
  const annualChartData = annualData.map(d => ({
    year: d.year.toString(),
    "Green Loans": d.greenLoans,
    "SLL": d.sllLoans,
    "Social Loans": d.socialLoans,
  }));

  // Weekly volume for the area chart
  const weeklyChartData = useMemo(() => {
    const step = Math.max(1, Math.floor(filteredWeekly.length / 200));
    return filteredWeekly
      .filter((_, i) => i % step === 0)
      .map(w => ({
        date: w.date,
        week: w.week,
        "Green Loans": w.greenLoans,
        "SLL": w.sllLoans,
      }));
  }, [filteredWeekly]);

  // Regional bar chart
  const regionalChartData = regionalData.map(d => ({
    year: d.year.toString(),
    "EMEA": d.emea,
    "Americas": d.americas,
    "APAC": d.apac,
  }));

  // Penetration rate data
  const penetrationChartData = penetrationData.map(d => ({
    year: d.year.toString(),
    "Global": d.global,
    "EMEA": d.emea,
    "Americas": d.americas,
    "APAC": d.apac,
  }));

  // Instrument mix for stacked area
  const mixChartData = instrumentMix.map(d => ({
    year: d.year.toString(),
    "SLL": d.sllShare,
    "Green Loans": d.greenShare,
    "Social Loans": d.socialShare,
  }));

  // KPI disclosure data
  const kpiChartData = sllKpiData.map(d => ({
    year: d.year.toString(),
    "Carbon/Energy": d.carbonEnergy,
    "Social": d.social,
    "Water": d.water,
    "Biodiversity": d.biodiversity,
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="h-4.5 w-4.5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-base font-semibold leading-tight">Green & SLL Market</h1>
              <p className="text-xs text-muted-foreground">Loan market overview since 2020</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger className="w-[120px] h-8 text-xs" data-testid="year-filter">
                <Calendar className="h-3 w-3 mr-1" />
                <SelectValue placeholder="All Years" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                <SelectItem value="2020">2020</SelectItem>
                <SelectItem value="2021">2021</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2025">2025</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={toggleDark}
              data-testid="theme-toggle"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <KpiCard
            title="Total Volume 2024"
            value={previousYear.total}
            change={previousYear.yoyChange}
            icon={DollarSign}
            suffix="B"
          />
          <KpiCard
            title="Green Loans 2024"
            value={previousYear.greenLoans}
            change={previousYear.greenYoy}
            icon={Leaf}
            suffix="B"
          />
          <KpiCard
            title="SLL Volume 2024"
            value={previousYear.sllLoans}
            change={previousYear.sllYoy}
            icon={BarChart3}
            suffix="B"
          />
          <KpiCard
            title="Penetration Rate"
            value={previousYear.penetrationRate}
            change={previousYear.penetrationRate - annualData[annualData.length - 3].penetrationRate > 0 ? 
              Math.round((previousYear.penetrationRate - annualData[annualData.length - 3].penetrationRate) / annualData[annualData.length - 3].penetrationRate * 100) : 
              Math.round((previousYear.penetrationRate - annualData[annualData.length - 3].penetrationRate) / annualData[annualData.length - 3].penetrationRate * 100)
            }
            icon={Globe2}
            suffix="%"
            prefix=""
          />
          <KpiCard
            title="2025 YTD"
            value={latestYear.total}
            change={latestYear.yoyChange}
            icon={TrendingDown}
            suffix="B"
          />
        </div>

        {/* Main Charts Area */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="h-9" data-testid="main-tabs">
            <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
            <TabsTrigger value="weekly" className="text-xs">Weekly Trends</TabsTrigger>
            <TabsTrigger value="regional" className="text-xs">Regional</TabsTrigger>
            <TabsTrigger value="structure" className="text-xs">Market Structure</TabsTrigger>
            <TabsTrigger value="events" className="text-xs">Timeline</TabsTrigger>
          </TabsList>

          {/* OVERVIEW TAB */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid lg:grid-cols-3 gap-4">
              {/* Annual Volume Stacked Bar */}
              <Card className="lg:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    Annual Sustainable Loan Issuance
                    <Tooltip>
                      <TooltipTrigger><Info className="h-3.5 w-3.5 text-muted-foreground" /></TooltipTrigger>
                      <TooltipContent className="max-w-xs text-xs">
                        Global annual issuance of green loans, sustainability-linked loans (SLLs), and social loans. 2025 is year-to-date.
                        Sources: BloombergNEF, Dealogic, Natixis.
                      </TooltipContent>
                    </Tooltip>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={annualChartData} barGap={2}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}B`} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="Green Loans" stackId="a" fill={COLORS.green} radius={[0, 0, 0, 0]} />
                      <Bar dataKey="SLL" stackId="a" fill={COLORS.teal} radius={[0, 0, 0, 0]} />
                      <Bar dataKey="Social Loans" stackId="a" fill={COLORS.amber} radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Sector Breakdown */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">Sector Allocation (2024)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={sectorData.slice(0, 6)}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="share2024"
                        nameKey="sector"
                      >
                        {sectorData.slice(0, 6).map((_, i) => (
                          <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        formatter={(val: number) => `${val}%`}
                        contentStyle={{ fontSize: 12, background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-1.5 mt-2">
                    {sectorData.slice(0, 6).map((s, i) => (
                      <div key={s.sector} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }} />
                          <span className="text-muted-foreground">{s.sector}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium tabular-nums">{s.share2024}%</span>
                          {s.trend === 'up' && <TrendingUp className="h-3 w-3 text-emerald-500" />}
                          {s.trend === 'down' && <TrendingDown className="h-3 w-3 text-red-400" />}
                          {s.trend === 'stable' && <Minus className="h-3 w-3 text-muted-foreground" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Penetration Rate */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  Sustainable Loan Penetration Rate (% of Total Syndicated Loans)
                  <Tooltip>
                    <TooltipTrigger><Info className="h-3.5 w-3.5 text-muted-foreground" /></TooltipTrigger>
                    <TooltipContent className="max-w-xs text-xs">
                      Share of SLLs and green loans in total syndicated loan issuance by region. Source: Natixis/Dealogic.
                    </TooltipContent>
                  </Tooltip>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={penetrationChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="year" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                    <RechartsTooltip content={<PercentTooltip />} />
                    <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                    <Line type="monotone" dataKey="Global" stroke={COLORS.green} strokeWidth={2.5} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="EMEA" stroke={COLORS.teal} strokeWidth={1.5} dot={{ r: 2.5 }} strokeDasharray="6 3" />
                    <Line type="monotone" dataKey="Americas" stroke={COLORS.amber} strokeWidth={1.5} dot={{ r: 2.5 }} strokeDasharray="6 3" />
                    <Line type="monotone" dataKey="APAC" stroke={COLORS.purple} strokeWidth={1.5} dot={{ r: 2.5 }} strokeDasharray="6 3" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* WEEKLY TAB */}
          <TabsContent value="weekly" className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  Weekly Issuance Volume
                  <Badge variant="outline" className="text-[10px] font-normal">
                    {yearFilter === "all" ? "2020 - 2025" : yearFilter}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={360}>
                  <AreaChart data={weeklyChartData}>
                    <defs>
                      <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.green} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={COLORS.green} stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.teal} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={COLORS.teal} stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(val) => {
                        const d = new Date(val);
                        return `${d.toLocaleString('default', { month: 'short' })} ${d.getFullYear().toString().slice(2)}`;
                      }}
                      interval={Math.floor(weeklyChartData.length / 10)}
                    />
                    <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v.toFixed(1)}B`} />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                    <Area type="monotone" dataKey="Green Loans" stroke={COLORS.green} strokeWidth={1.5} fill="url(#greenGrad)" />
                    <Area type="monotone" dataKey="SLL" stroke={COLORS.teal} strokeWidth={1.5} fill="url(#tealGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Cumulative Growth */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">Cumulative Issuance Since 2020</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={weeklyChartData.map((w, i) => {
                    const idx = Math.min(i * Math.max(1, Math.floor(filteredWeekly.length / 200)), filteredWeekly.length - 1);
                    return {
                      date: w.date,
                      "Green Loans (Cum.)": Math.round((filteredWeekly[idx]?.cumulativeGreen || 0) / 10) / 100,
                      "SLL (Cum.)": Math.round((filteredWeekly[idx]?.cumulativeSLL || 0) / 10) / 100,
                    };
                  })}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(val) => {
                        const d = new Date(val);
                        return `${d.toLocaleString('default', { month: 'short' })} ${d.getFullYear().toString().slice(2)}`;
                      }}
                      interval={Math.floor(weeklyChartData.length / 8)}
                    />
                    <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v.toFixed(1)}T`} />
                    <RechartsTooltip
                      content={({ active, payload, label }: any) => {
                        if (!active || !payload?.length) return null;
                        return (
                          <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-sm">
                            <p className="font-medium mb-1">{label}</p>
                            {payload.map((entry: any, i: number) => (
                              <div key={i} className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                                <span className="text-muted-foreground">{entry.name}:</span>
                                <span className="font-medium tabular-nums">${entry.value?.toFixed(2)}T</span>
                              </div>
                            ))}
                          </div>
                        );
                      }}
                    />
                    <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                    <Area type="monotone" dataKey="Green Loans (Cum.)" stroke={COLORS.green} strokeWidth={2} fill="url(#greenGrad)" />
                    <Area type="monotone" dataKey="SLL (Cum.)" stroke={COLORS.teal} strokeWidth={2} fill="url(#tealGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* REGIONAL TAB */}
          <TabsContent value="regional" className="space-y-4">
            <div className="grid lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">Regional Volumes ($B)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={regionalChartData} barGap={2}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}B`} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="EMEA" fill={COLORS.green} radius={[0, 0, 0, 0]} />
                      <Bar dataKey="Americas" fill={COLORS.teal} radius={[0, 0, 0, 0]} />
                      <Bar dataKey="APAC" fill={COLORS.amber} radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">Regional Market Share (%)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={regionalData.map(d => ({
                      year: d.year.toString(),
                      "EMEA": d.emeaShare,
                      "Americas": d.americasShare,
                      "APAC": d.apacShare,
                    }))} barGap={0}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} domain={[0, 100]} />
                      <RechartsTooltip content={<PercentTooltip />} />
                      <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="EMEA" stackId="a" fill={COLORS.green} />
                      <Bar dataKey="Americas" stackId="a" fill={COLORS.teal} />
                      <Bar dataKey="APAC" stackId="a" fill={COLORS.amber} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Regional highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Card className="border-l-2 border-l-emerald-500">
                <CardContent className="p-4">
                  <h4 className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">EMEA</h4>
                  <p className="text-lg font-bold tabular-nums">$335B <span className="text-xs font-normal text-muted-foreground">(2024)</span></p>
                  <p className="text-xs text-muted-foreground mt-1">Largest market — 52% global share. SLL dominance but declining penetration from 2022 peak amid greenwashing scrutiny.</p>
                </CardContent>
              </Card>
              <Card className="border-l-2 border-l-cyan-500">
                <CardContent className="p-4">
                  <h4 className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 mb-1">Americas</h4>
                  <p className="text-lg font-bold tabular-nums">$185B <span className="text-xs font-normal text-muted-foreground">(2024)</span></p>
                  <p className="text-xs text-muted-foreground mt-1">Fastest growth in 2024 (+27% YoY). ESG backlash from 2025 US policy changes causing sharp decline.</p>
                </CardContent>
              </Card>
              <Card className="border-l-2 border-l-amber-500">
                <CardContent className="p-4">
                  <h4 className="text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1">APAC</h4>
                  <p className="text-lg font-bold tabular-nums">$118B <span className="text-xs font-normal text-muted-foreground">(2024)</span></p>
                  <p className="text-xs text-muted-foreground mt-1">Counter-trend resilience in 2025. China green lending doubles. Penetration rate surging to 19%.</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* MARKET STRUCTURE TAB */}
          <TabsContent value="structure" className="space-y-4">
            <div className="grid lg:grid-cols-2 gap-4">
              {/* Instrument Mix */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    Instrument Mix (% of Sustainable Loans)
                    <Tooltip>
                      <TooltipTrigger><Info className="h-3.5 w-3.5 text-muted-foreground" /></TooltipTrigger>
                      <TooltipContent className="max-w-xs text-xs">
                        SLLs dominated the market since 2021 but are declining. Green loans gaining share, especially in 2025. Source: Natixis/Dealogic.
                      </TooltipContent>
                    </Tooltip>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={mixChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${Math.round(v)}%`} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} />
                      <RechartsTooltip content={<PercentTooltip />} />
                      <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="SLL" stackId="a" fill={COLORS.teal} />
                      <Bar dataKey="Green Loans" stackId="a" fill={COLORS.green} />
                      <Bar dataKey="Social Loans" stackId="a" fill={COLORS.amber} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* SLL KPI Types */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    SLL KPI Categories (% of Deals with KPI)
                    <Tooltip>
                      <TooltipTrigger><Info className="h-3.5 w-3.5 text-muted-foreground" /></TooltipTrigger>
                      <TooltipContent className="max-w-xs text-xs">
                        Types of KPIs used in sustainability-linked loans. Carbon/energy targets still dominate but social and biodiversity metrics are growing. Source: Natixis.
                      </TooltipContent>
                    </Tooltip>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={320}>
                    <LineChart data={kpiChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} domain={[0, 100]} />
                      <RechartsTooltip content={<PercentTooltip />} />
                      <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                      <Line type="monotone" dataKey="Carbon/Energy" stroke={COLORS.green} strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="Social" stroke={COLORS.teal} strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="Water" stroke={COLORS.amber} strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="Biodiversity" stroke={COLORS.purple} strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Annual data table */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">Annual Market Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs" data-testid="annual-table">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Year</th>
                        <th className="text-right py-2 px-3 font-semibold text-muted-foreground">Green Loans</th>
                        <th className="text-right py-2 px-3 font-semibold text-muted-foreground">SLLs</th>
                        <th className="text-right py-2 px-3 font-semibold text-muted-foreground">Social</th>
                        <th className="text-right py-2 px-3 font-semibold text-muted-foreground">Total</th>
                        <th className="text-right py-2 px-3 font-semibold text-muted-foreground">YoY</th>
                        <th className="text-right py-2 px-3 font-semibold text-muted-foreground">Penetration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {annualData.map((d) => (
                        <tr key={d.year} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                          <td className="py-2 px-3 font-medium">
                            {d.year}
                            {d.year === 2025 && <Badge variant="outline" className="ml-1 text-[9px] py-0">YTD</Badge>}
                          </td>
                          <td className="text-right py-2 px-3 tabular-nums">${d.greenLoans}B</td>
                          <td className="text-right py-2 px-3 tabular-nums">${d.sllLoans}B</td>
                          <td className="text-right py-2 px-3 tabular-nums">${d.socialLoans}B</td>
                          <td className="text-right py-2 px-3 tabular-nums font-semibold">${d.total}B</td>
                          <td className={`text-right py-2 px-3 tabular-nums font-medium ${
                            d.yoyChange === null ? '' :
                            d.yoyChange > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
                          }`}>
                            {d.yoyChange !== null ? `${d.yoyChange > 0 ? '+' : ''}${d.yoyChange}%` : '—'}
                          </td>
                          <td className="text-right py-2 px-3 tabular-nums">{d.penetrationRate}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* EVENTS TIMELINE TAB */}
          <TabsContent value="events" className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">Key Market Events (2020–2025)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                  <div className="space-y-4">
                    {keyEvents.map((event, i) => (
                      <div key={i} className="relative pl-10" data-testid={`event-${i}`}>
                        <div className={`absolute left-2.5 w-3 h-3 rounded-full border-2 border-background ${
                          event.impact === 'positive' ? 'bg-emerald-500' :
                          event.impact === 'negative' ? 'bg-red-400' :
                          'bg-muted-foreground'
                        }`} />
                        <div className="bg-card border border-border/60 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] text-muted-foreground tabular-nums">{event.date}</span>
                            <Badge
                              variant={event.impact === 'positive' ? 'default' : event.impact === 'negative' ? 'destructive' : 'secondary'}
                              className="text-[9px] py-0 h-4"
                            >
                              {event.impact === 'positive' ? '↑ Positive' : event.impact === 'negative' ? '↓ Negative' : '— Neutral'}
                            </Badge>
                          </div>
                          <h4 className="text-sm font-semibold">{event.title}</h4>
                          <p className="text-xs text-muted-foreground mt-0.5">{event.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Data Sources */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Data Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {dataSources.map((src) => (
                <a
                  key={src.name}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 p-2 rounded-md hover:bg-muted/50 transition-colors group"
                  data-testid={`source-${src.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium group-hover:text-primary transition-colors">{src.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{src.description}</p>
                  </div>
                </a>
              ))}
            </div>
            <p className="text-[10px] text-muted-foreground mt-3 border-t border-border/50 pt-2">
              Note: Weekly data is derived from annual totals using seasonal distribution models. Annual figures sourced from BloombergNEF (2020), Dealogic/Natixis (2021-2024), and Bloomberg Intelligence (2025 YTD). Regional data converted from EUR at approximate exchange rates per BBVA CIB. 2025 figures are year-to-date as of Q3.
            </p>
          </CardContent>
        </Card>

        <PerplexityAttribution />
      </main>
    </div>
  );
}
