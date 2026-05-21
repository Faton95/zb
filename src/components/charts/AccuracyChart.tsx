import {
  ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { executionData } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-lg">
      <p className="text-xs font-medium mb-2" style={{ color: '#6B7280', fontFamily: 'JetBrains Mono' }}>{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-xs mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: '#364153', fontFamily: 'JetBrains Mono' }}>{p.name}:</span>
          <span className="font-semibold" style={{ color: '#101828' }}>
            {p.value}{p.dataKey === 'percent' ? '%' : ''}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function AccuracyChart() {
  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col gap-5 h-full">
      <div>
        <h3 className="font-semibold text-base" style={{ color: '#101828', fontFamily: 'Inter' }}>
          Ойлик икро динамикаси (2026)
        </h3>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={executionData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(107,114,128,0.12)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: '#6B7280', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            tick={{ fill: '#6B7280', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
            domain={[0, 100]}
            ticks={[0, 20, 40, 60, 80]}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fill: '#6B7280', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
            domain={[0, 300]}
            ticks={[0, 65, 130, 195, 260]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: 12 }}
            formatter={(value) => (
              <span style={{ color: '#364153', fontSize: 13, fontFamily: 'JetBrains Mono' }}>{value}</span>
            )}
          />
          <Bar
            yAxisId="right"
            dataKey="projects"
            name="Лойиҳалар сони"
            fill="#E4AD53"
            fillOpacity={0.25}
            radius={[4, 4, 0, 0]}
            barSize={20}
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="percent"
            name="Икро %"
            stroke="#1D6284"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: '#1D6284' }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
