import {
  Radar,
  RadarChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { DIMENSIONS } from '../data/dimensions';
import type { Vendor } from '../types';

const PALETTE = ['#1F4B4A', '#B8864B', '#3E6B4C'];

export function RadarComparison({ vendors }: { vendors: Vendor[] }) {
  const data = DIMENSIONS.map((d) => {
    const row: Record<string, string | number> = { dimension: d.short };
    vendors.forEach((v) => {
      row[v.name] = v.scores[d.key];
    });
    return row;
  });

  return (
    <div className="w-full h-[400px] md:h-[460px]">
      <ResponsiveContainer>
        <RadarChart data={data} margin={{ top: 24, right: 24, bottom: 24, left: 24 }}>
          <PolarGrid stroke="#E6E1D8" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fill: '#57534E', fontSize: 12, fontFamily: 'Inter' }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 10]}
            tick={{ fill: '#8C857C', fontSize: 10 }}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              background: '#FFFFFF',
              border: '1px solid #E6E1D8',
              borderRadius: 6,
              fontSize: 12,
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
            iconType="circle"
          />
          {vendors.map((v, i) => (
            <Radar
              key={v.id}
              name={v.name}
              dataKey={v.name}
              stroke={PALETTE[i % PALETTE.length]}
              fill={PALETTE[i % PALETTE.length]}
              fillOpacity={0.12}
              strokeWidth={1.5}
            />
          ))}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
