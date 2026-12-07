# Andrés Bermúdez | Backend Software Engineer

I build backend systems and computational tools for complex problems. I focus on clear
architecture, explicit constraints, and rigorous validation.

[Portfolio](https://andresbetov.com) · [CV](https://files.andresbetov.com/cv-andres-bermudez-en.pdf) ·
[LinkedIn](https://www.linkedin.com/in/andresbetov/) · [GitHub](https://github.com/andresbetov) ·
[Email](mailto:andres@andresbetov.com)

![Andrés Bermúdez, Backend Software Engineer](public/og-image.jpg)

## About this project

This repository contains the source for my static Astro portfolio. It presents selected
software projects, professional experience, and education.

## Selected work

- **Elara.** A Spring Cloud microservices platform for inventory data and units of measure. It
  keeps service and database boundaries clear. [Source](https://github.com/elara-app/) ·
  [API documentation](https://github.com/elara-app/inventory-service#api) ·
  [Research report](https://zenodo.org/records/23679956)
- **Portfolio Construction Engine.** Uses hierarchical clustering and hierarchical risk parity
  to build allocations. It evaluates them on later market data. [Repository](https://github.com/andresbetov/hierarchical-clustering-portfolio-selector)
- **S&P 500 Volatility Forecasting.** Forecasts five-day realized volatility with walk-forward
  validation and a locked holdout. [Repository](https://github.com/andresbetov/sp500-dataset-ml-pipeline) ·
  [Model report](https://github.com/andresbetov/sp500-dataset-ml-pipeline/blob/main/docs/reports/model-performance-and-rigor.md)

## Built with

Astro, TypeScript, CSS, and GitHub Actions.

## Run locally

Use the Node.js version pinned in `.nvmrc`.

```sh
git clone https://github.com/andresbetov/andresbetov-portfolio.git
cd andresbetov-portfolio
npm ci
npm run dev
```

Run `npm run verify` for formatting, ESLint, Stylelint, Astro checks, and a static build. Run
`npm run build` to create the site in `dist/`, or `npm run preview` to preview that build locally.

## Source layout

- `src/data/` contains site metadata and portfolio content.
- `src/components/` contains page sections and reusable interface components.
- `src/pages/` contains the site routes.
- `src/styles/` contains design tokens and global styles.

## Project notes

- Read [AGENTS.md](AGENTS.md) for contributor and repository instructions.
- Read [docs/visual-system.md](docs/visual-system.md) for layout and responsive design decisions.
