import { FloatingAsset } from "@/src/components/visuals/FloatingAsset";

const analyticsAssets = [
  {
    src: "/visuals/analysis/spreadsheet-3d.webp",
    className: "analysis-asset analysis-asset-spreadsheet",
    width: 1334,
    height: 1179,
    duration: 10,
    delay: 0.2,
    amplitude: 5,
    rotation: -0.4,
    depth: -0.15,
  },
  {
    src: "/visuals/analysis/regression-card-3d.webp",
    className: "analysis-asset analysis-asset-scatter",
    width: 1402,
    height: 1122,
    duration: 8.4,
    delay: 0.6,
    amplitude: 5,
    rotation: 0.45,
    depth: 0.3,
  },
  {
    src: "/visuals/shared/laptop-analytics-clean.webp",
    className: "analysis-asset analysis-asset-laptop",
    width: 1536,
    height: 1024,
    duration: 11,
    delay: 0.1,
    amplitude: 6,
    rotation: 0.35,
    depth: 0.1,
    priority: true,
    sizes: "(max-width: 768px) 92vw, 42vw",
  },
  {
    src: "/visuals/analysis/calculator-report-3d.webp",
    className: "analysis-asset analysis-asset-calculator",
    width: 1254,
    height: 1254,
    duration: 12,
    delay: 0,
    amplitude: 6,
    rotation: 0.5,
    depth: 0.5,
  },
  {
    src: "/visuals/hero/manuscript-clean.webp",
    className: "analysis-asset analysis-asset-report",
    width: 1254,
    height: 1254,
    duration: 10.5,
    delay: 0.9,
    amplitude: 5,
    rotation: -0.35,
    depth: 0.12,
  },
];

export function AnalyticsVisualScene() {
  return (
    <div className="technical-visual analytics-scene" aria-hidden="true">
      <span className="scene-grid" />
      <span className="scene-atmosphere scene-atmosphere-one" />
      <span className="scene-atmosphere scene-atmosphere-two" />
      {analyticsAssets.map((asset) => (
        <FloatingAsset key={asset.src} {...asset} />
      ))}
    </div>
  );
}
