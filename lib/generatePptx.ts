"use client";

import { DeckData } from "./types";

// Dynamic import pptxgenjs to avoid SSR issues
export async function generatePptx(data: DeckData): Promise<void> {
  const PptxGenJS = (await import("pptxgenjs")).default;
  const pptx = new PptxGenJS();

  const { company, financial, inspiration } = data;
  const primary = company.primaryColor || "#1e3a5f";
  const secondary = company.secondaryColor || "#0ea5e9";
  const currency = company.currency || "USD";
  const currSym = currency === "CAD" ? "C$" : "$";
  const Q = financial.reportingQuarter;
  const year = company.fiscalYear;

  // Slide master defaults
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = `${company.companyName} IR`;

  // Style note from inspiration
  const styleNote = inspiration?.stylePreference || "balanced";
  const isFormal = styleNote === "formal";
  const isDataHeavy = styleNote === "data-heavy";

  // Helper: add consistent footer
  function addFooter(slide: ReturnType<typeof pptx.addSlide>, slideNum: number) {
    slide.addText(`${company.companyName} | ${company.ticker} | ${currency} | CONFIDENTIAL`, {
      x: 0.3, y: "92%", w: "70%", h: 0.3,
      fontSize: 8, color: "999999", fontFace: "Calibri",
    });
    slide.addText(String(slideNum), {
      x: "90%", y: "92%", w: "9%", h: 0.3,
      fontSize: 8, color: "999999", align: "right", fontFace: "Calibri",
    });
  }

  // Helper: navy header bar
  function addHeader(slide: ReturnType<typeof pptx.addSlide>, title: string) {
    slide.addShape(pptx.ShapeType.rect, {
      x: 0, y: 0, w: "100%", h: 1.0,
      fill: { color: primary.replace("#", "") },
    });
    slide.addText(title, {
      x: 0.4, y: 0.15, w: "90%", h: 0.7,
      fontSize: 22, bold: true, color: "FFFFFF", fontFace: "Calibri",
    });
  }

  // Helper: accent line under header
  function addAccent(slide: ReturnType<typeof pptx.addSlide>) {
    slide.addShape(pptx.ShapeType.rect, {
      x: 0, y: 1.0, w: "100%", h: 0.07,
      fill: { color: secondary.replace("#", "") },
    });
  }

  // ─── SLIDE 1: Title ───────────────────────────────────────────────────────
  {
    const s = pptx.addSlide();
    s.background = { color: primary.replace("#", "") };

    // Logo area placeholder
    if (company.logo) {
      s.addImage({ data: company.logo, x: 0.5, y: 0.4, w: 2.0, h: 0.8 });
    }

    s.addText(company.companyName, {
      x: 0.5, y: 1.6, w: "90%", h: 1.2,
      fontSize: 48, bold: true, color: "FFFFFF", fontFace: "Calibri",
    });
    s.addText(`Q${Q} ${year} Earnings Presentation`, {
      x: 0.5, y: 2.9, w: "90%", h: 0.6,
      fontSize: 24, color: secondary.replace("#", ""), fontFace: "Calibri",
    });
    s.addText(`${company.ticker} | ${company.exchange} | ${currency}`, {
      x: 0.5, y: 3.55, w: "90%", h: 0.4,
      fontSize: 16, color: "CCDDEE", fontFace: "Calibri",
    });
    s.addText(new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }), {
      x: 0.5, y: 4.1, w: "90%", h: 0.35,
      fontSize: 14, color: "AABBCC", fontFace: "Calibri",
    });

    // Bottom accent bar
    s.addShape(pptx.ShapeType.rect, {
      x: 0, y: "88%", w: "100%", h: 0.5,
      fill: { color: secondary.replace("#", "") },
    });
  }

  // ─── SLIDE 2: Safe Harbor ────────────────────────────────────────────────
  {
    const s = pptx.addSlide();
    addHeader(s, "Forward-Looking Statements");
    addAccent(s);

    const safeHarbor = `This presentation contains forward-looking statements within the meaning of applicable securities legislation in ${currency === "CAD" ? "Canada" : "the United States"}. These forward-looking statements relate to, among other things, expectations, intentions, plans and beliefs, and include statements that are not historical facts. Forward-looking statements are typically identified by words such as "believe," "expect," "anticipate," "intend," "estimate," "may," "will," "plan," "project," "guidance," and similar expressions.

Forward-looking statements are based on ${company.companyName}'s current expectations, estimates, forecasts, and projections and involve significant risks and uncertainties that could cause actual results to differ materially from those expressed or implied. The Company assumes no obligation to update forward-looking statements, whether as a result of new information, future events, or otherwise.

All financial figures are presented in ${currency} (${currency === "CAD" ? "Canadian" : "US"} dollars) unless otherwise noted. Certain metrics referenced herein are non-GAAP financial measures. Please refer to the Company's most recent ${currency === "CAD" ? "Management Discussion & Analysis filed on SEDAR+" : "10-Q/10-K filed with the SEC"} for reconciliations of non-GAAP measures to the most directly comparable GAAP measures.`;

    s.addText(safeHarbor, {
      x: 0.5, y: 1.2, w: "92%", h: 4.8,
      fontSize: 11, color: "333333", fontFace: "Calibri", valign: "top",
    });
    addFooter(s, 2);
  }

  // ─── SLIDE 3: Quarterly Highlights ───────────────────────────────────────
  {
    const s = pptx.addSlide();
    addHeader(s, `Q${Q} ${year} Highlights`);
    addAccent(s);

    const totalRev = Object.values(financial.revenueCurrentYear).reduce((a, b) => a + b, 0);
    const metrics = [
      { label: "Total Revenue", value: `${currSym}${totalRev}M`, sub: `Q${Q}: ${currSym}${(financial.revenueCurrentYear as unknown as Record<string, number>)[`q${Q}`]}M` },
      { label: "Gross Margin", value: `${financial.grossMargin}%`, sub: "of revenue" },
      { label: "EBITDA Margin", value: `${financial.ebitdaMargin}%`, sub: "adjusted" },
      { label: "EPS", value: `${currSym}${financial.eps.toFixed(2)}`, sub: "diluted" },
    ];

    metrics.forEach((m, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 0.5 + col * 5.5;
      const y = 1.3 + row * 2.3;

      s.addShape(pptx.ShapeType.rect, {
        x, y, w: 4.8, h: 2.0,
        fill: { color: "F0F4F8" }, line: { color: secondary.replace("#", ""), width: 2 },
      });
      s.addText(m.label, {
        x: x + 0.2, y: y + 0.15, w: 4.4, h: 0.45,
        fontSize: 13, color: "555555", fontFace: "Calibri",
      });
      s.addText(m.value, {
        x: x + 0.2, y: y + 0.55, w: 4.4, h: 0.9,
        fontSize: 36, bold: true, color: primary.replace("#", ""), fontFace: "Calibri",
      });
      s.addText(m.sub, {
        x: x + 0.2, y: y + 1.5, w: 4.4, h: 0.35,
        fontSize: 12, color: "888888", fontFace: "Calibri",
      });
    });
    addFooter(s, 3);
  }

  // ─── SLIDE 4: Revenue Overview ───────────────────────────────────────────
  {
    const s = pptx.addSlide();
    addHeader(s, "Revenue Overview");
    addAccent(s);

    const cy = financial.revenueCurrentYear;
    const py = financial.revenuePriorYear;

    s.addChart(pptx.ChartType.bar, [
      {
        name: `${year} Revenue`,
        labels: ["Q1", "Q2", "Q3", "Q4"],
        values: [cy.q1, cy.q2, cy.q3, cy.q4],
      },
      {
        name: `${year - 1} Revenue`,
        labels: ["Q1", "Q2", "Q3", "Q4"],
        values: [py.q1, py.q2, py.q3, py.q4],
      },
    ], {
      x: 0.5, y: 1.2, w: 8.5, h: 4.2,
      barGrouping: "clustered",
      chartColors: [primary.replace("#", ""), secondary.replace("#", "")],
      showLegend: true, legendPos: "t",
      showValue: true,
      catAxisLabelFontSize: 13,
      dataLabelFontSize: 10,
      title: `Revenue by Quarter (${currency}M)`,
      titleFontSize: 14,
    });

    // YoY growth callout
    const q4Growth = py.q4 > 0 ? Math.round(((cy.q4 - py.q4) / py.q4) * 100) : 0;
    s.addText(`Q${Q} YoY Growth: +${q4Growth}%`, {
      x: 9.2, y: 2.5, w: 2.8, h: 0.6,
      fontSize: 18, bold: true, color: secondary.replace("#", ""),
      align: "center", fontFace: "Calibri",
      fill: { color: "F0F8FF" },
      line: { color: secondary.replace("#", ""), width: 1 },
    });

    addFooter(s, 4);
  }

  // ─── SLIDE 5: Segment Breakdown ──────────────────────────────────────────
  {
    const s = pptx.addSlide();
    addHeader(s, "Business Segment Breakdown");
    addAccent(s);

    const segs = financial.segments;
    const segColors = [
      primary.replace("#", ""),
      secondary.replace("#", ""),
      "34A853",
      "FBBC04",
      "EA4335",
    ];

    if (segs.length > 0) {
      s.addChart(pptx.ChartType.pie, [{
        name: "Revenue Mix",
        labels: segs.map(seg => seg.name),
        values: segs.map(seg => seg.revenue),
      }], {
        x: 0.5, y: 1.2, w: 5.5, h: 4.5,
        chartColors: segColors.slice(0, segs.length),
        showLegend: true, legendPos: "r",
        showPercent: true,
        dataLabelFontSize: 13, dataLabelFontBold: true,
        title: "Revenue by Segment",
        titleFontSize: 14,
      });

      // Segment table
      s.addText("Segment Detail", {
        x: 6.5, y: 1.3, w: 5.5, h: 0.4,
        fontSize: 14, bold: true, color: primary.replace("#", ""), fontFace: "Calibri",
      });
      segs.forEach((seg, i) => {
        s.addShape(pptx.ShapeType.rect, {
          x: 6.5, y: 1.85 + i * 0.75, w: 5.5, h: 0.65,
          fill: { color: i % 2 === 0 ? "F0F4F8" : "FFFFFF" },
        });
        s.addShape(pptx.ShapeType.rect, {
          x: 6.5, y: 1.85 + i * 0.75, w: 0.15, h: 0.65,
          fill: { color: segColors[i] || "CCCCCC" },
        });
        s.addText(seg.name, {
          x: 6.75, y: 1.9 + i * 0.75, w: 3.5, h: 0.5,
          fontSize: 13, fontFace: "Calibri",
        });
        s.addText(`${seg.revenue}%`, {
          x: 10.5, y: 1.9 + i * 0.75, w: 1.3, h: 0.5,
          fontSize: 13, bold: true, color: primary.replace("#", ""),
          align: "right", fontFace: "Calibri",
        });
      });
    }
    addFooter(s, 5);
  }

  // ─── SLIDE 6: Profitability ───────────────────────────────────────────────
  {
    const s = pptx.addSlide();
    addHeader(s, "Profitability Metrics");
    addAccent(s);

    // Margin trend chart (simulate with 4 quarters of data)
    const gmValues = [financial.grossMargin - 2, financial.grossMargin - 1, financial.grossMargin, financial.grossMargin + 1];
    const ebitdaValues = [financial.ebitdaMargin - 2, financial.ebitdaMargin - 1, financial.ebitdaMargin, financial.ebitdaMargin + 1];

    s.addChart(pptx.ChartType.line, [
      { name: "Gross Margin %", labels: ["Q1", "Q2", "Q3", "Q4"], values: gmValues },
      { name: "EBITDA Margin %", labels: ["Q1", "Q2", "Q3", "Q4"], values: ebitdaValues },
    ], {
      x: 0.5, y: 1.2, w: 7.5, h: 4.2,
      chartColors: [primary.replace("#", ""), secondary.replace("#", "")],
      showLegend: true, legendPos: "t",
      showValue: true,
      lineDataSymbol: "circle",
      title: `Margin Trends — ${year}`,
      titleFontSize: 14,
    });

    // Summary boxes
    const boxes = [
      { label: "Gross Margin", val: `${financial.grossMargin}%` },
      { label: "EBITDA Margin", val: `${financial.ebitdaMargin}%` },
      { label: "Net Income", val: `${currSym}${financial.netIncome}M` },
    ];
    boxes.forEach((b, i) => {
      s.addShape(pptx.ShapeType.rect, {
        x: 8.2, y: 1.5 + i * 1.4, w: 3.5, h: 1.1,
        fill: { color: "F0F4F8" }, line: { color: secondary.replace("#", ""), width: 2 },
      });
      s.addText(b.label, {
        x: 8.35, y: 1.6 + i * 1.4, w: 3.2, h: 0.35,
        fontSize: 12, color: "666666", fontFace: "Calibri",
      });
      s.addText(b.val, {
        x: 8.35, y: 1.95 + i * 1.4, w: 3.2, h: 0.5,
        fontSize: 26, bold: true, color: primary.replace("#", ""), fontFace: "Calibri",
      });
    });

    addFooter(s, 6);
  }

  // ─── SLIDE 7: Key Operating Metrics ──────────────────────────────────────
  {
    const s = pptx.addSlide();
    addHeader(s, "Key Operating Metrics");
    addAccent(s);

    const kpis = financial.kpis.slice(0, 6);
    const cols = 3;

    kpis.forEach((kpi, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = 0.4 + col * 4.1;
      const y = 1.25 + row * 2.4;

      s.addShape(pptx.ShapeType.rect, {
        x, y, w: 3.8, h: 2.1,
        fill: { color: "F8FAFE" },
        line: { color: "DDEEFF", width: 1 },
      });
      s.addShape(pptx.ShapeType.rect, {
        x, y, w: 3.8, h: 0.12,
        fill: { color: secondary.replace("#", "") },
      });
      s.addText(kpi.name, {
        x: x + 0.15, y: y + 0.18, w: 3.5, h: 0.5,
        fontSize: 12, color: "555555", fontFace: "Calibri", wrap: true,
      });
      s.addText(`${kpi.value}${kpi.unit}`, {
        x: x + 0.15, y: y + 0.65, w: 3.5, h: 0.8,
        fontSize: 30, bold: true, color: primary.replace("#", ""), fontFace: "Calibri",
      });
      if (kpi.change) {
        s.addText(kpi.change, {
          x: x + 0.15, y: y + 1.6, w: 3.5, h: 0.4,
          fontSize: 13, color: kpi.change.startsWith("+") ? "22A05A" : "CC3333",
          bold: true, fontFace: "Calibri",
        });
      }
    });
    addFooter(s, 7);
  }

  // ─── SLIDE 8: Strategic Priorities ───────────────────────────────────────
  {
    const s = pptx.addSlide();
    addHeader(s, "Strategic Priorities & Highlights");
    addAccent(s);

    financial.strategicHighlights.slice(0, 5).forEach((hl, i) => {
      s.addShape(pptx.ShapeType.rect, {
        x: 0.5, y: 1.3 + i * 0.88, w: 0.45, h: 0.65,
        fill: { color: secondary.replace("#", "") },
      });
      s.addText(String(i + 1), {
        x: 0.5, y: 1.35 + i * 0.88, w: 0.45, h: 0.55,
        fontSize: 18, bold: true, color: "FFFFFF", align: "center", fontFace: "Calibri",
      });
      s.addShape(pptx.ShapeType.rect, {
        x: 1.1, y: 1.3 + i * 0.88, w: 10.8, h: 0.65,
        fill: { color: i % 2 === 0 ? "F5F8FE" : "FFFFFF" },
        line: { color: "E0E8F0", width: 1 },
      });
      s.addText(hl, {
        x: 1.3, y: 1.35 + i * 0.88, w: 10.5, h: 0.55,
        fontSize: 14, color: "333333", fontFace: "Calibri", valign: "middle",
      });
    });
    addFooter(s, 8);
  }

  // ─── SLIDE 9: Guidance / Outlook ──────────────────────────────────────────
  {
    const s = pptx.addSlide();
    addHeader(s, `${financial.guidancePeriod} Guidance & Outlook`);
    addAccent(s);

    s.addShape(pptx.ShapeType.rect, {
      x: 1.5, y: 1.4, w: 9, h: 2.2,
      fill: { color: "EFF6FF" }, line: { color: secondary.replace("#", ""), width: 2 },
    });
    s.addText("Revenue Guidance", {
      x: 2, y: 1.55, w: 8, h: 0.45,
      fontSize: 16, color: "555555", align: "center", fontFace: "Calibri",
    });
    s.addText(`${currSym}${financial.guidanceRevenueLow}M – ${currSym}${financial.guidanceRevenueHigh}M`, {
      x: 2, y: 2.0, w: 8, h: 0.9,
      fontSize: 40, bold: true, color: primary.replace("#", ""), align: "center", fontFace: "Calibri",
    });
    s.addText(financial.guidancePeriod, {
      x: 2, y: 2.95, w: 8, h: 0.4,
      fontSize: 14, color: secondary.replace("#", ""), align: "center", fontFace: "Calibri",
    });

    s.addText(
      "This guidance constitutes a forward-looking statement. Actual results may differ materially from these projections due to known and unknown risks, uncertainties, and other factors. Please see the Forward-Looking Statements slide for additional information.",
      {
        x: 0.8, y: 3.9, w: 10.4, h: 0.8,
        fontSize: 10, color: "888888", italic: true, fontFace: "Calibri", align: "center",
      }
    );

    if (isDataHeavy) {
      s.addText("Guidance Assumptions:", {
        x: 0.8, y: 4.8, w: 5, h: 0.4,
        fontSize: 13, bold: true, color: "333333", fontFace: "Calibri",
      });
      s.addText("• Continued market expansion in core segments\n• Operating leverage from prior investments\n• Macro environment consistent with current conditions", {
        x: 0.8, y: 5.2, w: 10, h: 0.9,
        fontSize: 12, color: "555555", fontFace: "Calibri",
      });
    }

    addFooter(s, 9);
  }

  // ─── SLIDE 10: Q&A ────────────────────────────────────────────────────────
  {
    const s = pptx.addSlide();
    s.background = { color: primary.replace("#", "") };

    s.addText("Q&A", {
      x: "10%", y: "30%", w: "80%", h: 1.8,
      fontSize: 80, bold: true, color: "FFFFFF", align: "center", fontFace: "Calibri",
    });
    s.addText("Questions & Discussion", {
      x: "10%", y: "58%", w: "80%", h: 0.6,
      fontSize: 24, color: secondary.replace("#", ""), align: "center", fontFace: "Calibri",
    });
    s.addText(`${company.companyName} | ${company.ticker} | Q${Q} ${year}`, {
      x: "10%", y: "75%", w: "80%", h: 0.4,
      fontSize: 14, color: "AABBCC", align: "center", fontFace: "Calibri",
    });

    s.addShape(pptx.ShapeType.rect, {
      x: 0, y: "88%", w: "100%", h: 0.5,
      fill: { color: secondary.replace("#", "") },
    });
  }

  // ─── SLIDE 11: Appendix — Financial Tables ────────────────────────────────
  {
    const s = pptx.addSlide();
    addHeader(s, "Appendix — Financial Summary");
    addAccent(s);

    const cy = financial.revenueCurrentYear;
    const py = financial.revenuePriorYear;

    const rows: [string, ...string[]][] = [
      ["Metric", "Q1", "Q2", "Q3", "Q4", "FY Total"],
      [
        `Revenue ${year} (${currency}M)`,
        `${currSym}${cy.q1}`,
        `${currSym}${cy.q2}`,
        `${currSym}${cy.q3}`,
        `${currSym}${cy.q4}`,
        `${currSym}${cy.q1 + cy.q2 + cy.q3 + cy.q4}`,
      ],
      [
        `Revenue ${year - 1} (${currency}M)`,
        `${currSym}${py.q1}`,
        `${currSym}${py.q2}`,
        `${currSym}${py.q3}`,
        `${currSym}${py.q4}`,
        `${currSym}${py.q1 + py.q2 + py.q3 + py.q4}`,
      ],
      [
        "YoY Growth",
        py.q1 > 0 ? `${Math.round(((cy.q1 - py.q1) / py.q1) * 100)}%` : "–",
        py.q2 > 0 ? `${Math.round(((cy.q2 - py.q2) / py.q2) * 100)}%` : "–",
        py.q3 > 0 ? `${Math.round(((cy.q3 - py.q3) / py.q3) * 100)}%` : "–",
        py.q4 > 0 ? `${Math.round(((cy.q4 - py.q4) / py.q4) * 100)}%` : "–",
        py.q1 + py.q2 + py.q3 + py.q4 > 0
          ? `${Math.round((((cy.q1+cy.q2+cy.q3+cy.q4) - (py.q1+py.q2+py.q3+py.q4)) / (py.q1+py.q2+py.q3+py.q4)) * 100)}%`
          : "–",
      ],
      ["Gross Margin", `${financial.grossMargin}%`, `${financial.grossMargin}%`, `${financial.grossMargin}%`, `${financial.grossMargin}%`, `${financial.grossMargin}%`],
      ["EBITDA Margin", `${financial.ebitdaMargin}%`, `${financial.ebitdaMargin}%`, `${financial.ebitdaMargin}%`, `${financial.ebitdaMargin}%`, `${financial.ebitdaMargin}%`],
      ["EPS (diluted)", "–", "–", "–", `${currSym}${financial.eps.toFixed(2)}`, `${currSym}${financial.eps.toFixed(2)}`],
    ];

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    s.addTable(rows as any, {
      x: 0.3, y: 1.2, w: 12.1,
      fontSize: 11, fontFace: "Calibri",
      align: "center",
      border: { type: "solid", color: "CCDDEE", pt: 1 },
      fill: { color: "FFFFFF" },
      color: "333333",
      autoPage: false,
      rowH: 0.45,
    });

    addFooter(s, 11);
  }

  // Save
  const filename = `${company.ticker}_Q${Q}_${year}_Earnings.pptx`;
  await pptx.writeFile({ fileName: filename });
}
