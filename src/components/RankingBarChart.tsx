import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import type { VendorScore } from '../scoring';

export function RankingBarChart({ rankings }: { rankings: VendorScore[] }) {
  const data = rankings.map((r) => ({
    name: r.vendor.name,
    score: Number(r.score.toFixed(1)),
  }));

  return (
    <div className="w-full h-[320px]">
      <ResponsiveContainer>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 8, right: 24, bottom: 8, left: 16 }}
        >
          <CartesianGrid strokeDasharray="2 4" stroke="#E6E1D8" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fill: '#8C857C', fontSize: 11 }}
            axisLine={{ stroke: '#E6E1D8' }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: '#2C2A28', fontSize: 12 }}
            width={180}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(31,75,74,0.06)' }}
            contentStyle={{
              background: '#FFFFFF',
              border: '1px solid #E6E1D8',
              borderRadius: 6,
              fontSize: 12,
            }}
            formatter={(v: number) => [`${v} / 100`, 'Weighted score']}
          />
          <Bar dataKey="score" radius={[0, 4, 4, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={i === 0 ? '#1F4B4A' : '#2E6B68'} fillOpacity={i === 0 ? 1 : 0.7} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
