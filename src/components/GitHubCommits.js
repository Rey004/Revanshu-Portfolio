"use client";

import { useState, useEffect, useMemo } from "react";

const LEVEL_COLORS = {
  0: "#161b22",
  1: "#0e4429",
  2: "#006d32",
  3: "#26a641",
  4: "#39d353",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function GitHubCommits({ compact = false }) {
  const [days, setDays] = useState([]);
  const [total, setTotal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/github-contributions");
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        if (!cancelled && Array.isArray(data.days)) {
          setDays(data.days);
          setTotal(data.total || null);
          setLoading(false);
        }
      } catch {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  // Group days into Sunday-Saturday week columns + month labels
  const { weeks, monthLabels } = useMemo(() => {
    if (days.length === 0) return { weeks: [], monthLabels: [] };

    const firstDate = new Date(`${days[0].date}T00:00:00`);
    const startPad = firstDate.getDay(); // 0 = Sun
    const padded = [
      ...Array.from({ length: startPad }, () => null),
      ...days,
    ];

    const cols = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      cols.push(slice);
    }

    const labels = [];
    let lastMonth = -1;
    cols.forEach((week, colIdx) => {
      const firstValid = week.find((d) => d !== null);
      if (firstValid) {
        const m = new Date(`${firstValid.date}T00:00:00`).getMonth();
        if (m !== lastMonth) {
          labels.push({ colIdx, label: MONTHS[m] });
          lastMonth = m;
        }
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [days]);

  const cellSize = compact ? 10 : 12;
  const cellGap = compact ? 3 : 3.5;

  return (
    <div className="border border-[#262a30] rounded-xl bg-[#0b0e14] p-4 md:p-5 shadow-2xl">
      {/* Top Info Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs font-mono text-[#c9d1d9]">
          <span className="w-2 h-2 rounded-full bg-[#39d353] animate-pulse" />
          <span>
            {total ? `${total} contributions in the last year` : "GitHub Contributions"}
          </span>
        </div>
        <a
          href="https://github.com/Rey004"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-mono text-[#8b949e] hover:text-white transition-colors inline-flex items-center gap-1"
        >
          <span>@Rey004</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
          </svg>
        </a>
      </div>

      {/* Contribution Grid */}
      {loading ? (
        <div className="h-[118px] w-full rounded-lg bg-[#11161d] animate-pulse" />
      ) : weeks.length === 0 ? (
        <div className="py-6 text-center text-xs font-mono text-[#8b949e]">
          Unable to load contribution graph.{" "}
          <a
            href="https://github.com/Rey004"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline"
          >
            View on GitHub →
          </a>
        </div>
      ) : (
        <div className="overflow-x-auto pb-1">
          <div className="inline-block min-w-full">
            {/* Month Labels */}
            <div
              className="relative h-4 mb-1 text-[10px] font-sans text-[#8b949e]"
              style={{ marginLeft: compact ? 28 : 32 }}
            >
              {monthLabels.map((m, idx) => (
                <span
                  key={`${m.label}-${idx}`}
                  className="absolute top-0 whitespace-nowrap"
                  style={{ left: m.colIdx * (cellSize + cellGap) }}
                >
                  {m.label}
                </span>
              ))}
            </div>

            {/* Day Labels + Heatmap Matrix */}
            <div className="flex items-start">
              {/* Day of week labels */}
              <div
                className="flex flex-col justify-between text-[10px] font-sans text-[#8b949e] pr-2 select-none shrink-0"
                style={{
                  height: 7 * cellSize + 6 * cellGap,
                  paddingTop: cellSize + cellGap - 2,
                  paddingBottom: cellSize + cellGap - 2,
                }}
              >
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              {/* Week columns */}
              <div className="flex" style={{ gap: cellGap }}>
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col" style={{ gap: cellGap }}>
                    {week.map((day, dIdx) =>
                      day ? (
                        <div
                          key={day.date}
                          onMouseEnter={() => setHovered(day)}
                          onMouseLeave={() => setHovered(null)}
                          title={`${day.date}`}
                          className="rounded-[2px] transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-white/60"
                          style={{
                            width: cellSize,
                            height: cellSize,
                            backgroundColor: LEVEL_COLORS[day.level] || LEVEL_COLORS[0],
                          }}
                        />
                      ) : (
                        <div
                          key={`empty-${wIdx}-${dIdx}`}
                          style={{ width: cellSize, height: cellSize }}
                        />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Legend Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2 border-t border-[#1b2028] text-[11px] text-[#8b949e]">
        <span className="font-mono text-[10px]">
          {hovered ? `${hovered.date} · Activity level ${hovered.level}/4` : "Live from github.com/Rey004"}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px]">Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className="w-2.5 h-2.5 rounded-[2px] inline-block"
              style={{ backgroundColor: LEVEL_COLORS[lvl] }}
            />
          ))}
          <span className="text-[10px]">More</span>
        </div>
      </div>
    </div>
  );
}
