import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { fundingByDirection } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-lg">
      <p className="text-xs font-medium mb-2" style={{ color: '#6B7280', fontFamily: 'JetBrains Mono' }}>{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-xs mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: '#364153', fontFamily: 'JetBrains Mono' }}>{p.name}:</span>
          <span className="font-semibold" style={{ color: '#101828' }}>{p.value.toLocaleString()} млрд</span>
        </div>
      ))}
    </div>
  );
};

export default function LanguageBarChart() {
  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col gap-5 h-full">
      <div>
        <h3 className="font-semibold text-base" style={{ color: '#101828', fontFamily: 'Inter' }}>
          Йўналишлар бўйича молиялаштириш (млрд сўм)
        </h3>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={fundingByDirection}
          margin={{ top: 10, right: 10, bottom: 0, left: -10 }}
          barCategoryGap="30%"
          barGap={4}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(107,114,128,0.12)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: '#6B7280', fontSize: 11, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
            interval={0}
            width={80}
          />
          <YAxis
            tick={{ fill: '#6B7280', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
            ticks={[0, 2000, 4000, 6000, 8000]}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
          <Legend
            wrapperStyle={{ paddingTop: 12 }}
            formatter={(value) => (
              <span style={{ color: '#364153', fontSize: 13, fontFamily: 'JetBrains Mono' }}>{value}</span>
            )}
          />
          <Bar dataKey="allocated" name="Ажратилган" fill="#1D6284" radius={[4, 4, 0, 0]} />
          <Bar dataKey="utilized" name="Ўзлаштирилган" fill="#48AF73" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
