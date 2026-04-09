import { Deck } from "./types";

export async function exportDeckToPPTX(deck: Deck): Promise<void> {
  const PptxGenJS = (await import("pptxgenjs")).default;
  const pptx = new PptxGenJS();

  pptx.author = deck.company;
  pptx.title = deck.name;
  pptx.subject = `${deck.company} (${deck.ticker}) Investor Presentation`;

  for (const slide of deck.slides) {
    const pptSlide = pptx.addSlide();

    // Common header bar
    pptSlide.addShape("rect" as never, {
      x: 0,
      y: 0,
      w: "100%",
      h: 0.6,
      fill: { color: deck.primaryColor.replace("#", "") },
    });

    switch (slide.type) {
      case "title":
        pptSlide.addText(deck.company, {
          x: 0.5,
          y: 1.5,
          w: 9,
          fontSize: 36,
          bold: true,
          color: deck.primaryColor.replace("#", ""),
        });
        pptSlide.addText(slide.title, {
          x: 0.5,
          y: 2.5,
          w: 9,
          fontSize: 24,
          color: "333333",
        });
        if (slide.subtitle) {
          pptSlide.addText(slide.subtitle, {
            x: 0.5,
            y: 3.2,
            w: 9,
            fontSize: 16,
            color: "666666",
          });
        }
        break;

      case "safeHarbor":
        pptSlide.addText("Safe Harbor Statement", {
          x: 0.5,
          y: 0.1,
          w: 9,
          fontSize: 16,
          bold: true,
          color: "FFFFFF",
        });
        pptSlide.addText(
          slide.body ||
            "This presentation contains forward-looking statements. Actual results may differ materially.",
          {
            x: 0.5,
            y: 1.0,
            w: 9,
            h: 4,
            fontSize: 10,
            color: "333333",
            valign: "top",
          }
        );
        break;

      case "agenda":
        pptSlide.addText(slide.title, {
          x: 0.5,
          y: 0.1,
          w: 9,
          fontSize: 16,
          bold: true,
          color: "FFFFFF",
        });
        if (slide.bullets) {
          pptSlide.addText(
            slide.bullets.map((b, i) => ({
              text: `${i + 1}. ${b}`,
              options: { fontSize: 14, color: "333333", breakLine: true, paraSpaceAfter: 8 },
            })),
            { x: 0.8, y: 1.2, w: 8, h: 4 }
          );
        }
        break;

      case "financialHighlights":
      case "keyMetrics":
      case "customerMetrics":
        pptSlide.addText(slide.title, {
          x: 0.5,
          y: 0.1,
          w: 9,
          fontSize: 16,
          bold: true,
          color: "FFFFFF",
        });
        if (slide.metrics) {
          slide.metrics.forEach((m, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            pptSlide.addText(
              [
                { text: m.label, options: { fontSize: 11, color: "666666", breakLine: true } },
                { text: m.value, options: { fontSize: 22, bold: true, color: "333333", breakLine: true } },
                { text: m.change, options: { fontSize: 11, color: m.positive ? "16a34a" : "dc2626" } },
              ],
              {
                x: 0.5 + col * 4.5,
                y: 1.2 + row * 1.8,
                w: 4,
                h: 1.5,
                fill: { color: "F8F9FA" },
                rectRadius: 0.1,
              }
            );
          });
        }
        break;

      case "revenueChart":
        pptSlide.addText(slide.title, {
          x: 0.5,
          y: 0.1,
          w: 9,
          fontSize: 16,
          bold: true,
          color: "FFFFFF",
        });
        if (slide.chartData && slide.chartData.length > 0) {
          pptSlide.addText("(See interactive chart in web view)", {
            x: 1,
            y: 2.5,
            w: 8,
            fontSize: 14,
            color: "999999",
            align: "center",
          });
        }
        break;

      case "segmentBreakdown":
        pptSlide.addText(slide.title, {
          x: 0.5,
          y: 0.1,
          w: 9,
          fontSize: 16,
          bold: true,
          color: "FFFFFF",
        });
        if (slide.segments) {
          slide.segments.forEach((seg, i) => {
            pptSlide.addText(`${seg.name}: ${seg.value}%`, {
              x: 1,
              y: 1.5 + i * 0.8,
              w: 8,
              fontSize: 16,
              color: "333333",
              bullet: true,
            });
          });
        }
        break;

      case "guidanceOutlook":
        pptSlide.addText(slide.title, {
          x: 0.5,
          y: 0.1,
          w: 9,
          fontSize: 16,
          bold: true,
          color: "FFFFFF",
        });
        if (slide.bullets) {
          pptSlide.addText(
            slide.bullets.map((b) => ({
              text: b,
              options: { fontSize: 14, color: "333333", bullet: true, breakLine: true, paraSpaceAfter: 8 },
            })),
            { x: 0.8, y: 1.2, w: 8, h: 3 }
          );
        }
        pptSlide.addText("⚠️ Forward-Looking Statements: See Safe Harbor slide.", {
          x: 0.5,
          y: 4.5,
          w: 9,
          fontSize: 10,
          color: "92400e",
          fill: { color: "FEF3C7" },
        });
        break;

      case "managementTeam":
        pptSlide.addText(slide.title, {
          x: 0.5,
          y: 0.1,
          w: 9,
          fontSize: 16,
          bold: true,
          color: "FFFFFF",
        });
        if (slide.teamMembers) {
          slide.teamMembers.forEach((m, i) => {
            pptSlide.addText(
              [
                { text: m.name, options: { fontSize: 14, bold: true, color: "333333", breakLine: true } },
                { text: m.title, options: { fontSize: 11, color: deck.primaryColor.replace("#", ""), breakLine: true } },
                { text: m.bio, options: { fontSize: 10, color: "666666" } },
              ],
              {
                x: 0.3 + (i % 2) * 4.7,
                y: 1.2 + Math.floor(i / 2) * 2,
                w: 4.3,
                h: 1.7,
                fill: { color: "F8F9FA" },
                rectRadius: 0.1,
              }
            );
          });
        }
        break;

      case "qAndA":
        pptSlide.addText("Q & A", {
          x: 0,
          y: 1.5,
          w: "100%",
          fontSize: 48,
          bold: true,
          color: deck.primaryColor.replace("#", ""),
          align: "center",
        });
        if (slide.subtitle) {
          pptSlide.addText(slide.subtitle, {
            x: 0,
            y: 3.2,
            w: "100%",
            fontSize: 16,
            color: "666666",
            align: "center",
          });
        }
        break;

      default:
        pptSlide.addText(slide.title, {
          x: 0.5,
          y: 0.1,
          w: 9,
          fontSize: 16,
          bold: true,
          color: "FFFFFF",
        });
        if (slide.body) {
          pptSlide.addText(slide.body, {
            x: 0.5,
            y: 1.2,
            w: 9,
            h: 4,
            fontSize: 12,
            color: "333333",
            valign: "top",
          });
        }
        if (slide.bullets) {
          pptSlide.addText(
            slide.bullets.map((b) => ({
              text: b,
              options: { fontSize: 13, color: "333333", bullet: true, breakLine: true, paraSpaceAfter: 6 },
            })),
            { x: 0.8, y: 1.2, w: 8, h: 4 }
          );
        }
        break;
    }
  }

  await pptx.writeFile({ fileName: `${deck.company}_IR_Deck.pptx` });
}
