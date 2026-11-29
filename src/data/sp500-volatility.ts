import type { Tier } from "./tiers";

export type VolatilityCardTier = Extract<
  Tier,
  "edge" | "services" | "security"
>;

export type VolatilityCard = {
  id: string;
  index: string;
  tier: VolatilityCardTier;
  label: string;
  title: string;
  description: string;
  dataLabel: string;
};

export type StackItem = {
  label: string;
  tier: Extract<Tier, "edge" | "services" | "data">;
};

export type ProjectLink = {
  label: string;
  href: string;
  icon: string;
  variant: "primary" | "secondary";
};

export type ValidationLegendItem = {
  swatch: "train" | "purge" | "test" | "holdout";
  label: string;
};

export type BenchmarkSeries = {
  label: string;
  value: number;
};

export type AdvantageGroup = {
  group: number;
  value: number;
};

const benchmarkModel: BenchmarkSeries = {
  label: "XGBoost model",
  value: 0.068804,
};

const benchmarkClassic: BenchmarkSeries = {
  label: "Classic method (HAR-RV)",
  value: 0.09457,
};

const errorReduction = (
  (1 - benchmarkModel.value / benchmarkClassic.value) *
  100
).toFixed(2);

const advantageGroups: readonly AdvantageGroup[] = [
  { group: 1, value: 64.4 },
  { group: 2, value: 69.6 },
  { group: 3, value: 69 },
  { group: 4, value: 64.8 },
  { group: 5, value: 57.3 },
  { group: 6, value: 37.6 },
  { group: 7, value: -3 },
  { group: 8, value: -79.3 },
  { group: 9, value: -113.4 },
  { group: 10, value: -32.4 },
];

const advantagePeak = advantageGroups.reduce((peak, item) =>
  item.value > peak.value ? item : peak,
);
const advantageTrough = advantageGroups.reduce((trough, item) =>
  item.value < trough.value ? item : trough,
);
const modelAdvantageGroups = advantageGroups.filter((item) => item.value > 0);
const benchmarkAdvantageGroups = advantageGroups.filter(
  (item) => item.value < 0,
);
const modelAdvantageRange = `${modelAdvantageGroups[0].group} to ${
  modelAdvantageGroups[modelAdvantageGroups.length - 1].group
}`;
const benchmarkAdvantageRange = `${benchmarkAdvantageGroups[0].group} to ${
  benchmarkAdvantageGroups[benchmarkAdvantageGroups.length - 1].group
}`;

export const sp500 = {
  meta: {
    featured: "FEATURED PROJECT",
    name: "S&P 500 VOLATILITY FORECASTING",
    projectIndex: 3,
    projectCount: 3,
    chips: ["Research pipeline", "Time-series ML", "Financial data"],
  },
  titleLead: "Building predictive models",
  titleTrail: "with temporal and statistical rigor.",
  subtitle:
    "A research pipeline that forecasts five-day realized volatility across S&P 500 constituents, with emphasis on data integrity, leakage prevention and rigorous out-of-sample evaluation.",
  evidence: {
    validation: {
      id: "sp500-validation-title",
      index: "01",
      tier: "edge",
      label: "VALIDATION",
      title: "Tested on the future, not the past.",
      description:
        "Each round learns only from earlier dates and predicts what comes next. The latest 500 dates stay locked for one final test.",
      dataLabel: "Locked holdout · evaluated once",
    },
    benchmark: {
      id: "sp500-benchmark-title",
      index: "02",
      tier: "services",
      label: "BENCHMARK",
      title: "Does it beat the classic method?",
      description:
        "On data it never saw during training, the model makes clearly smaller forecasting errors.",
      dataLabel: "Historical holdout · October 20, 2026",
    },
    advantage: {
      id: "sp500-advantage-title",
      index: "03",
      tier: "security",
      label: "WHERE IT HOLDS",
      title: "Where does the advantage hold?",
      description:
        "The model performs better across lower-volatility observations, while the conventional method performs better in the highest-volatility groups.",
      dataLabel: "Historical holdout · October 20, 2026",
    },
  } satisfies Record<string, VolatilityCard>,
  panels: {
    validation: {
      foldsLabel: "FOLDS OVER TIME",
      futureLabel: "FUTURE",
      folds: ["fold 1", "fold 2", "fold 3", "fold 4", "fold 5"],
      holdout: {
        value: "500",
        label: "final dates",
        note: "scored once",
      },
      legend: [
        { swatch: "train", label: "Train" },
        { swatch: "purge", label: "Purge" },
        { swatch: "test", label: "Test" },
        { swatch: "holdout", label: "Holdout" },
      ],
      description:
        "Folds over time: five walk-forward folds. Each fold trains on earlier dates, purges a gap, then tests on the next window. The final 500 dates are a locked holdout, scored once. Legend: Train, Purge, Test and Holdout.",
    },
    benchmark: {
      metric: `${errorReduction}%`,
      metricLabel: "smaller errors than the classic method",
      model: benchmarkModel,
      classic: benchmarkClassic,
      footnote: "QLIKE · Lower is better",
      description: `Out-of-sample QLIKE error: ${benchmarkModel.label} ${benchmarkModel.value.toFixed(6)} versus ${benchmarkClassic.label} ${benchmarkClassic.value.toFixed(6)}. The model makes ${errorReduction}% smaller errors. Lower is better.`,
    },
    advantage: {
      heading: "ADVANTAGE OVER BENCHMARK",
      caption: "10 groups · Ordered from lowest to highest realized volatility",
      modelLabel: "MODEL BETTER",
      benchmarkLabel: "BENCHMARK BETTER",
      peak: advantagePeak,
      trough: advantageTrough,
      groups: advantageGroups,
      description: `Advantage over the benchmark across ${advantageGroups.length} volatility groups ordered from lowest to highest realized volatility. The model is better in groups ${modelAdvantageRange}, peaking at ${advantagePeak.value}% in group ${advantagePeak.group}. The benchmark is better in groups ${benchmarkAdvantageRange}, most strongly at ${Math.abs(advantageTrough.value)}% in group ${advantageTrough.group}.`,
    },
  },
  stack: [
    { label: "Python 3.12", tier: "edge" },
    { label: "XGBoost", tier: "services" },
    { label: "Parquet", tier: "services" },
    { label: "pytest", tier: "data" },
    { label: "Machine Learning", tier: "services" },
  ] satisfies readonly StackItem[],
  links: [
    {
      label: "GitHub repository",
      href: "https://github.com/andresbetov/sp500-dataset-ml-pipeline",
      icon: "github",
      variant: "secondary",
    },
    {
      label: "Final report",
      href: "https://github.com/andresbetov/sp500-dataset-ml-pipeline/blob/main/docs/reports/model-performance-and-rigor.md",
      icon: "file-text",
      variant: "primary",
    },
  ] satisfies readonly ProjectLink[],
} as const;
