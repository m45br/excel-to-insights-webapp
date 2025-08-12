# Excel-to-Insights Web App

Minimalist, Apple-style web app for instant Excel data visualizations and export to PPTX/PDF.

## Features

- Drag-and-drop Excel (.xlsx/.xls/.csv) upload, privacy-first (client-side parsing)
- Data profiling: schema inference, missing values, min/max, sample rows
- Auto-suggested interactive dashboard (Plotly/ECharts): line/bar/scatter, etc.
- Export visuals as PowerPoint (.pptx) or PDF (16:9, one chart per slide)
- Accessibility: keyboard nav, ARIA, focus rings, contrast
- Apple aesthetic: SF Pro fonts, neutral color, whitespace, rounded corners

## Setup

```bash
npm install
npm start
```

## Limits

- Max file size: 50MB
- Supported formats: .xlsx, .xls, .csv
- All data processing is local (privacy)
- At least 3 default visuals within 5s for 100k-row file

## Libraries

- React
- SheetJS (xlsx)
- Plotly.js (or ECharts/Vega-Lite)
- PptxGenJS
- html2pdf.js (PDF export, optional)

## Design Tokens

| Token        | Value                  |
|--------------|------------------------|
| Font family  | SF Pro, system stack   |
| Radius       | 16px                   |
| Spacing      | 24px                   |
| Accent color | #0a84ff (light)        |
|              | #64d2ff (dark)         |
| Shadow       | 0 4px 16px rgba(0,0,0,0.04) |
| Card bg      | #fff (light) / #222 (dark)  |

## Accessibility

- WCAG 2.2 AA
- Full keyboard navigation
- Focus indicators and ARIA labels

## Privacy

- Files parsed locally in browser. No server upload.