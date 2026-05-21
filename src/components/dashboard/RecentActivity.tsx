import { recentActivities } from '../../data/mockData';

export default function RecentActivity() {
  const half = Math.ceil(recentActivities.length / 2);
  const col1 = recentActivities.slice(0, half);
  const col2 = recentActivities.slice(half);

  return (
    <section style={{ background: '#E3E9EA' }} className="px-6 py-6">
      <h2 className="text-2xl font-bold mb-5" style={{ color: '#101828', fontFamily: 'Inter' }}>
        Охирги фаоллик
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {[col1, col2].map((col, ci) => (
          <div key={ci} className="space-y-3">
            {col.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl px-5 py-4 flex items-center gap-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: '#101828', fontFamily: 'Inter' }}>
                    {item.text}
                  </p>
                  <p className="text-xs mt-1" style={{ color: '#6A7282', fontFamily: 'JetBrains Mono' }}>
                    {item.time}
                  </p>
                </div>
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.color }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
