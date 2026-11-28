import type { Tier } from "./tiers";

export type ProjectTier = Extract<Tier, "edge" | "data" | "security">;

export type EvidenceFact = {
  lead: string;
  text: string;
  tier: Extract<Tier, "edge" | "data">;
};

export type EvidenceCardData = {
  id: string;
  index: string;
  tier: ProjectTier;
  label: string;
  title: string;
  description: string;
  facts?: readonly EvidenceFact[];
};

export type ChartColor = "blue" | "amber" | "slate";

export type TechStackItem = {
  label: string;
  tier: ProjectTier;
};

export type ProjectLink = {
  label: string;
  href: string;
  icon: string;
  variant: "primary" | "secondary";
};

export type CorrelationRow = {
  symbol: string;
  color: Extract<ChartColor, "blue" | "amber">;
};

export type AllocationHolding = {
  symbol: string;
  weight: number;
  risk: number;
};

export type EvaluationSeries = {
  key: string;
  name: string;
  value: number;
  color: ChartColor;
  tag?: string;
};

const correlationRows = [
  { symbol: "ABBV", color: "blue" },
  { symbol: "MRK", color: "blue" },
  { symbol: "JNJ", color: "blue" },
  { symbol: "CVX", color: "amber" },
  { symbol: "JPM", color: "amber" },
  { symbol: "WMT", color: "amber" },
] satisfies readonly CorrelationRow[];

const allocationHoldings = [
  { symbol: "JNJ", weight: 21.8, risk: 18.9 },
  { symbol: "WMT", weight: 17.9, risk: 16.4 },
  { symbol: "CVX", weight: 17.1, risk: 17.7 },
  { symbol: "MRK", weight: 15.7, risk: 18.0 },
  { symbol: "JPM", weight: 15.3, risk: 15.7 },
  { symbol: "ABBV", weight: 12.2, risk: 13.3 },
] satisfies readonly AllocationHolding[];

const evaluationBaseline = 0.456;

const evaluationSeries = [
  {
    key: "A",
    name: "HRP (this engine)",
    value: 0.502,
    color: "blue",
  },
  {
    key: "B",
    name: "Equal weight",
    value: evaluationBaseline,
    color: "slate",
    tag: "BASELINE",
  },
  {
    key: "C",
    name: "Inverse volatility",
    value: 0.521,
    color: "amber",
  },
] satisfies readonly EvaluationSeries[];

const evaluationLead = evaluationSeries[0];
const correlationSymbols = correlationRows.map((row) => row.symbol).join(", ");
const correlationClusters = (["blue", "amber"] as const).map((color) =>
  correlationRows
    .filter((row) => row.color === color)
    .map((row) => row.symbol)
    .join(", "),
);
const allocationSummary = allocationHoldings
  .map(
    (holding) =>
      `${holding.symbol} ${holding.weight.toFixed(1)}% and ${holding.risk.toFixed(1)}%`,
  )
  .join("; ");
const evaluationSummary = evaluationSeries
  .map((item) => `${item.name} ${item.value.toFixed(3)}`)
  .join(", ");
const evaluationDelta = (evaluationLead.value - evaluationBaseline).toFixed(3);

export const portfolioEngine = {
  meta: {
    featured: "FEATURED PROJECT",
    name: "PORTFOLIO CONSTRUCTION ENGINE",
    projectIndex: 2,
    projectCount: 3,
    chips: ["Quantitative engine", "Hierarchical clustering", "HRP allocation"],
  },
  titleLines: [
    "Turning asset relationships",
    "into risk-aware portfolio allocations.",
  ],
  subtitle:
    "Rather than ranking stocks in isolation, the engine groups assets by how their returns move together, then uses those relationships to build a constrained portfolio. Its allocations are evaluated against simpler strategies on later market data.",
  evidence: {
    relationships: {
      id: "pce-relationships-title",
      index: "01",
      tier: "edge",
      label: "ASSET RELATIONSHIPS",
      title: "How assets connect",
      description:
        "Groups stocks by how closely their returns move together, revealing relationships that guide portfolio construction.",
      facts: [
        { lead: "12 → 6", text: "stocks pass the screen", tier: "edge" },
        { lead: "Signed distance", text: "keeps hedges apart", tier: "data" },
      ],
    },
    allocation: {
      id: "pce-allocation-title",
      index: "02",
      tier: "data",
      label: "PORTFOLIO ALLOCATION",
      title: "From hierarchy to allocation",
      description:
        "The resulting structure guides how capital is distributed, while revealing how much risk each holding contributes.",
      facts: [
        { lead: "5–30%", text: "weight bounds per asset", tier: "edge" },
        {
          lead: "No inversion",
          text: "of the covariance matrix",
          tier: "data",
        },
      ],
    },
    evaluation: {
      id: "pce-evaluation-title",
      index: "03",
      tier: "security",
      label: "OUT-OF-SAMPLE EVALUATION",
      title: "Does the allocation hold up?",
      description:
        "Each portfolio is tested on later market data and compared with simpler allocation strategies across multiple historical periods.",
    },
  } satisfies Record<string, EvidenceCardData>,
  panels: {
    correlation: {
      rows: correlationRows,
      cells: [
        [3, 2, 1, 0, 0, 0],
        [2, 3, 2, 0, 0, 0],
        [1, 2, 3, 0, 0, 0],
        [0, 0, 0, 3, 2, 1],
        [0, 0, 0, 2, 3, 2],
        [0, 0, 0, 1, 2, 3],
      ],
      labels: {
        correlation: "CORRELATION",
        hierarchy: "HIERARCHY",
        distance: "DISTANCE",
        scaleMin: "0",
        scaleMax: "1",
        note: "Schematic · illustrative structure",
      },
      description: `Correlation matrix for ${correlationSymbols} in two clusters: ${correlationClusters[0]} and ${correlationClusters[1]}. The hierarchy tree shows how the clusters separate by distance.`,
    },
    allocation: {
      legend: {
        weight: "Capital weight",
        risk: "Risk contribution",
      },
      ticks: ["0%", "10%", "20%"],
      holdings: allocationHoldings,
      description: `Capital weight and risk contribution by holding: ${allocationSummary}.`,
    },
    evaluation: {
      label: "MEDIAN OUT-OF-SAMPLE SHARPE",
      axisLabel: "SHARPE",
      ticks: ["0", "0.2", "0.4", "0.6"],
      baseline: evaluationBaseline,
      delta: evaluationDelta,
      series: evaluationSeries,
      note: "16 folds · No transaction costs · Gap within noise",
      description: `Median out-of-sample Sharpe ratio by strategy: ${evaluationSummary}. ${evaluationLead.name} improves on the ${evaluationBaseline.toFixed(3)} baseline by ${evaluationDelta}, and the gap is within noise.`,
    },
  },
  stack: [
    { label: "Python 3.11–3.13", tier: "edge" },
    { label: "NumPy · SciPy", tier: "data" },
    { label: "Hypothesis", tier: "data" },
    { label: "Ruff · Pyright", tier: "security" },
    { label: "GitHub Actions", tier: "security" },
  ] satisfies readonly TechStackItem[],
  links: [
    {
      label: "GitHub repository",
      href: "https://github.com/andresbetov/hierarchical-clustering-portfolio-selector",
      icon: "github",
      variant: "secondary",
    },
    {
      label: "Try in Codespaces",
      href: "https://codespaces.new/andresbetov/hierarchical-clustering-portfolio-selector",
      icon: "monitor",
      variant: "primary",
    },
  ] satisfies readonly ProjectLink[],
  footnote:
    "Research and education instrument, not investment advice · All results belong to the 10 September 2026 historical snapshot · Survivorship bias and no transaction costs.",
} as const;
