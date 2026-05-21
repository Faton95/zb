import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { fundingSourcesData } from '../../data/mockData';

const total = fundingSourcesData.reduce((s, d) => s + d.value, 0);

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-lg">
      <p className="text-xs font-semibold mb-1" style={{ color: '#101828' }}>{d.name}</p>
      <p className="text-xs" style={{ color: '#6B7280', fontFamily: 'JetBrains Mono' }}>
        {d.value} трлн · {((d.value / total) * 100).toFixed(0)}%
      </p>
    </div>
  );
};

export default function FundingDonut() {
  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col gap-5 h-full">
      <h3 className="font-semibold text-base" style={{ color: '#101828', fontFamily: 'Inter' }}>
        Молиялаштириш манбалари
      </h3>

      <div className="flex-1 flex flex-col items-center gap-4">
        <div className="relative">
          <ResponsiveContainer width={200} height={200}>
            <PieChart>
              <Pie
                data={fundingSourcesData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
                strokeWidth={0}
                startAngle={90}
                endAngle={-270}
              >
                {fundingSourcesData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full space-y-3">
          {fundingSourcesData.map((d) => (
            <div key={d.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: d.color }} />
                <span className="text-sm" style={{ color: '#364153', fontFamily: 'JetBrains Mono' }}>
                  {d.name}
                </span>
              </div>
              <span className="text-sm font-semibold" style={{ color: '#101828', fontFamily: 'Inter' }}>
                {d.value} трлн
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
