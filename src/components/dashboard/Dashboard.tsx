import StatCard from '../charts/StatCard';
import AccuracyChart from '../charts/AccuracyChart';
import LanguageBarChart from '../charts/LanguageBarChart';
import DistributionDonut from '../charts/DistributionDonut';
import FundingDonut from '../charts/ModelTable';
import RecentActivity from './RecentActivity';
import { statCards } from '../../data/mockData';

const mapProjects = [
  { name: 'Инсон салоҳияти', sub: '45 вилоят · 782 лойиҳалар', pct: '23%', color: '#8CC8ED' },
  { name: 'Иқтисодиёт', sub: '52 вилоят · 1.3К лойиҳалар', pct: '32%', color: '#48AF73' },
  { name: 'Экология', sub: '17 вилоят · 291 лойиҳалар', pct: '18%', color: '#1D6284' },
  { name: 'Давлат бошқарув', sub: '28 вилоят · 456 лойиҳалар', pct: '101%', color: '#E4AD53' },
  { name: 'Хавфсизлик', sub: '13 вилоят · 189 лойиҳалар', pct: '13%', color: '#CF5848' },
];

export default function Dashboard() {
  return (
    <div className="flex-1 overflow-y-auto" style={{ background: '#F5F7F6' }}>
      {/* Header + Stat cards */}
      <section style={{ background: '#E3E9EA' }} className="px-6 pt-6 pb-6">
        <div className="mb-5">
          <h1 className="text-2xl font-bold" style={{ color: '#101828', fontFamily: 'Inter' }}>
            Асосий панел
          </h1>
          <p className="text-sm mt-1" style={{ color: '#6A7282', fontFamily: 'JetBrains Mono' }}>
            Стратегик режалаштириш ва рисклашининг рақами платформаси — 16 модул
          </p>
        </div>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map((card) => (
            <StatCard key={card.id} card={card} />
          ))}
        </div>
      </section>

      {/* Charts row 1 */}
      <div className="px-6 py-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <AccuracyChart />
        </div>
        <DistributionDonut />
      </div>

      {/* Charts row 2 */}
      <div className="px-6 pb-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <LanguageBarChart />
        </div>
        <FundingDonut />
      </div>

      {/* Map / Monitoring section */}
      <section className="px-6 pb-5">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#101828', fontFamily: 'Inter' }}>
          Стратегик лойиҳалар мониторинги
        </h2>
        <div className="rounded-2xl overflow-hidden flex" style={{ minHeight: 420 }}>
          {/* Sidebar panel */}
          <div className="w-72 shrink-0 flex flex-col" style={{ background: '#202E35' }}>
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-white/10">
              <p className="text-xs font-semibold" style={{ color: '#51A2FF', fontFamily: 'Inter' }}>
                ЎЗБЕКИСТОН - 2030
              </p>
              <div className="mt-3 flex gap-6">
                <div>
                  <p className="font-anton text-2xl" style={{ color: 'white', fontFamily: 'Anton, sans-serif' }}>16.7 трлн</p>
                  <p className="text-xs mt-0.5" style={{ color: '#99A1AF', fontFamily: 'JetBrains Mono' }}>Бажарилган</p>
                </div>
                <div>
                  <p className="font-anton text-2xl" style={{ color: 'white', fontFamily: 'Anton, sans-serif' }}>25.6 трлн</p>
                  <p className="text-xs mt-0.5" style={{ color: '#99A1AF', fontFamily: 'JetBrains Mono' }}>Ажратилган</p>
                </div>
              </div>
              <p className="text-xs font-medium mt-3" style={{ color: '#51A2FF', fontFamily: 'Inter' }}>
                999 ЛОЙИҲА
              </p>
            </div>
            {/* Tab nav */}
            <div className="flex border-b border-white/10">
              {['Муниципал', 'Худудлар', 'Сектора', 'Лойиҳалар'].map((tab, i) => (
                <button
                  key={tab}
                  className="flex-1 py-3 text-[11px] font-medium transition-colors"
                  style={{
                    color: i === 0 ? 'white' : '#99A1AF',
                    fontFamily: 'JetBrains Mono',
                    borderBottom: i === 0 ? '2px solid #478797' : '2px solid transparent',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
            {/* Project list */}
            <div className="flex-1 overflow-y-auto">
              {mapProjects.map((p) => (
                <div
                  key={p.name}
                  className="flex items-center px-5 py-4 border-b border-white/[0.06] hover:bg-white/[0.04] cursor-pointer transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium" style={{ color: 'white', fontFamily: 'Inter' }}>{p.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#99A1AF', fontFamily: 'JetBrains Mono' }}>{p.sub}</p>
                  </div>
                  <span className="text-sm font-bold ml-3" style={{ color: p.color, fontFamily: 'Inter' }}>{p.pct}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map area */}
          <div className="flex-1 relative flex items-center justify-center" style={{ background: '#19232' }}>
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #192327 0%, #1a2b30 100%)' }}
            >
              {/* Dot markers */}
              {[
                { top: '30%', left: '25%', color: '#1D6284' },
                { top: '45%', left: '40%', color: '#48AF73' },
                { top: '55%', left: '60%', color: '#8CC8ED' },
                { top: '35%', left: '70%', color: '#E4AD53' },
                { top: '65%', left: '35%', color: '#CF5848' },
              ].map((dot, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 rounded-full animate-pulse"
                  style={{ top: dot.top, left: dot.left, background: dot.color }}
                />
              ))}
              {/* Legend */}
              <div
                className="absolute bottom-4 left-4 px-4 py-3 rounded-xl"
                style={{ background: '#354750' }}
              >
                <p className="text-xs mb-2" style={{ color: '#6B7280', fontFamily: 'JetBrains Mono' }}>
                  Интерактив харита
                </p>
                {mapProjects.map((p) => (
                  <div key={p.name} className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                    <span className="text-xs" style={{ color: '#99A1AF', fontFamily: 'JetBrains Mono' }}>{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent activity */}
      <RecentActivity />
    </div>
  );
}
