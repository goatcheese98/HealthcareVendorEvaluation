import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
  ReferenceLine,
} from 'recharts';
import type { Vendor } from '../types';

type Point = {
  x: number;
  y: number;
  name: string;
  category: string;
};

export function TradeoffScatter({ vendors }: { vendors: Vendor[] }) {
  const points: Point[] = vendors.map((v) => ({
    x: v.scores.easeOfImplementation,
    y: v.scores.privacy,
    name: v.name,
    category: v.category,
  }));

  return (
    <div className="w-full h-[340px]">
      <ResponsiveContainer>
        <ScatterChart margin={{ top: 16, right: 24, bottom: 40, left: 16 }}>
          <CartesianGrid strokeDasharray="2 4" stroke="#E6E1D8" />
          <XAxis
            type="number"
            dataKey="x"
            name="Ease of implementation"
            domain={[0, 10]}
            tick={{ fill: '#8C857C', fontSize: 11 }}
            axisLine={{ stroke: '#E6E1D8' }}
            tickLine={false}
            label={{
              value: 'Ease of implementation →',
              position: 'insideBottom',
              offset: -24,
              fill: '#57534E',
              fontSize: 11,
            }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Privacy"
            domain={[0, 10]}
            tick={{ fill: '#8C857C', fontSize: 11 }}
            axisLine={{ stroke: '#E6E1D8' }}
            tickLine={false}
            label={{
              value: 'Privacy →',
              angle: -90,
              position: 'insideLeft',
              fill: '#57534E',
              fontSize: 11,
            }}
          />
          <ZAxis range={[120, 120]} />
          <ReferenceLine x={5} stroke="#E6E1D8" />
          <ReferenceLine y={5} stroke="#E6E1D8" />
          <Tooltip
            cursor={{ strokeDasharray: '3 3', stroke: '#B8864B' }}
            contentStyle={{
              background: '#FFFFFF',
              border: '1px solid #E6E1D8',
              borderRadius: 6,
              fontSize: 12,
            }}
            formatter={(value: number, key: string) => [value, key]}
            labelFormatter={() => ''}
          />
          <Scatter
            data={points}
            fill="#1F4B4A"
            shape={(props: unknown) => {
              // Typed loosely — Recharts passes a payload with our data.
              const p = props as { cx: number; cy: number; payload: Point };
              return (
                <g>
                  <circle cx={p.cx} cy={p.cy} r={6} fill="#1F4B4A" />
                  <text
                    x={p.cx + 10}
                    y={p.cy + 4}
                    fontSize={11}
                    fill="#2C2A28"
                    fontFamily="Inter"
                  >
                    {p.payload.name}
                  </text>
                </g>
              );
            }}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
