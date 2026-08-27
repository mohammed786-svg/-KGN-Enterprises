"use client";

import { FadeIn } from "@/components/fade-in";
import { gradingSpecs, materialSpecs } from "@/lib/data";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const afsChartData = gradingSpecs.map((g) => ({
  name: g.grade,
  afs: g.mid,
  range: g.afsLabel,
}));

const moistureData = [
  { name: "Dry sand", value: 0, fill: "#0a2342" },
  { name: "Wet sand", value: 3.5, fill: "#f5a623" },
];

const COLORS = ["#0a2342", "#1e3a5f", "#f5a623"];

export function GradingCharts() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <FadeIn>
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            AFS grading
          </p>
          <h3 className="mt-2 font-heading text-xl font-black uppercase text-navy">
            Grade vs AFS number
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Mid-point AFS for coarse, medium and fine grades
          </p>
          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={afsChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fill: "#0a2342", fontSize: 12 }} />
                <YAxis
                  domain={[0, 70]}
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  label={{
                    value: "AFS No.",
                    angle: -90,
                    position: "insideLeft",
                    fill: "#64748b",
                    fontSize: 11,
                  }}
                />
                <Tooltip
                  formatter={(value) => [`AFS ~${value}`, "Mid-point"]}
                  labelFormatter={(label) => {
                    const row = afsChartData.find((d) => d.name === label);
                    return `${label} (${row?.range ?? ""})`;
                  }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #d5dee9",
                  }}
                />
                <Bar dataKey="afs" radius={[8, 8, 0, 0]}>
                  {afsChartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {gradingSpecs.map((g) => (
              <div
                key={g.grade}
                className="rounded-xl bg-background px-3 py-2 text-center"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-gold">
                  {g.grade}
                </p>
                <p className="font-heading text-sm font-bold text-navy">
                  AFS {g.afsLabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.08}>
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Material specs
          </p>
          <h3 className="mt-2 font-heading text-xl font-black uppercase text-navy">
            Clay & moisture
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Moisture comparison — dry vs wet sand (%)
          </p>
          <div className="mt-4 h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moistureData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  type="number"
                  domain={[0, 5]}
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  unit="%"
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={80}
                  tick={{ fill: "#0a2342", fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value) => [`${value}%`, "Moisture"]}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #d5dee9",
                  }}
                />
                <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                  {moistureData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {materialSpecs.map((s) => (
              <div
                key={s.name}
                className="rounded-xl border border-border bg-background p-3 text-center"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  {s.name}
                </p>
                <p className="mt-1 font-heading text-lg font-black text-navy">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
