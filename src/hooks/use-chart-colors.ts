"use client";

import { useEffect, useState } from "react";

function resolveToHex(varName: string): string {
  const el = document.createElement("canvas");
  el.width = 1;
  el.height = 1;
  const ctx = el.getContext("2d")!;

  const probe = document.createElement("div");
  probe.style.color = `var(${varName})`;
  document.body.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  document.body.removeChild(probe);

  ctx.fillStyle = resolved;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

export function useChartColors() {
  const [colors, setColors] = useState({
    primary: "#6366f1",
    chart2: "#22c55e",
    muted: "#71717a",
    mutedBg: "#f4f4f5",
    cardBg: "#ffffff",
    border: "#e4e4e7",
    fg: "#09090b",
  });

  useEffect(() => {
    function update() {
      setColors({
        primary: resolveToHex("--primary"),
        chart2: resolveToHex("--chart-2"),
        muted: resolveToHex("--muted-foreground"),
        mutedBg: resolveToHex("--muted"),
        cardBg: resolveToHex("--card"),
        border: resolveToHex("--border"),
        fg: resolveToHex("--foreground"),
      });
    }

    update();

    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return colors;
}
