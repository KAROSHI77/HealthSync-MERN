import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

/*
  Props:
   - data: [{ name, value }]
   - colors: [color1, color2, ...] optional
   - innerSize: number (inner radius)
*/
export default function ProgressPie({ data, colors, innerSize = 50 }) {
  const palette = colors || ["#A7FFD8", "#D6C5FF", "#F6F9F7", "#E6FFEF"];
  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={innerSize}
            outerRadius={100}
            paddingAngle={4}
            startAngle={90}
            endAngle={-270}
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={palette[index % palette.length]} />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              background: "rgba(255,255,255,0.95)",
              borderRadius: 10,
              border: "none",
              boxShadow: "0 8px 22px rgba(12,30,20,0.08)",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}