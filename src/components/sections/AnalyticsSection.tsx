import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Sparkles, BarChart2 } from 'lucide-react';

const monthLabels = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'];

const generationsData = [42, 65, 58, 94, 110, 127];
const tokensData = [0.8, 1.2, 1.1, 1.8, 2.1, 2.4];

const typeDistribution = [
  { label: 'Статьи', value: 34, color: 'from-indigo-500 to-blue-500', pct: 34 },
  { label: 'Email', value: 22, color: 'from-orange-500 to-amber-500', pct: 22 },
  { label: 'SEO', value: 19, color: 'from-emerald-500 to-teal-500', pct: 19 },
  { label: 'Реклама', value: 14, color: 'from-pink-500 to-rose-500', pct: 14 },
  { label: 'Telegram', value: 11, color: 'from-blue-500 to-cyan-500', pct: 11 },
];

const maxGen = Math.max(...generationsData);
const maxTok = Math.max(...tokensData);

function BarChart({
  data,
  max,
  color,
  label,
  inView,
  unit = '',
}: {
  data: number[];
  max: number;
  color: string;
  label: string;
  inView: boolean;
  unit?: string;
}) {
  const MAX_PX = 112;
  return (
    <div>
      <div className="text-xs text-white/35 font-medium mb-4">{label}</div>
      <div className="flex items-end gap-2">
        {data.map((val, i) => {
          const px = Math.round((val / max) * MAX_PX);
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1.5 group">
              <motion.div
                className={`w-full rounded-t-lg bg-gradient-to-t ${color}`}
                initial={{ height: 0 }}
                animate={inView ? { height: px } : { height: 0 }}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.08 }}
                title={`${val}${unit}`}
              />
              <span className="text-[10px] text-white/25">{monthLabels[i]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LineChart({ data, max, inView }: { data: number[]; max: number; inView: boolean }) {
  const width = 300;
  const height = 80;
  const padding = 8;

  const points = data.map((val, i) => ({
    x: padding + (i / (data.length - 1)) * (width - padding * 2),
    y: height - padding - ((val / max) * (height - padding * 2)),
  }));

  const pathD = points.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = points[i - 1];
    const cp1x = prev.x + (pt.x - prev.x) / 2;
    return `${acc} C ${cp1x} ${prev.y} ${cp1x} ${pt.y} ${pt.x} ${pt.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height: 80 }}>
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(99,102,241,0.4)" />
          <stop offset="100%" stopColor="rgba(99,102,241,0)" />
        </linearGradient>
        <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <line
          key={t}
          x1={padding}
          y1={padding + t * (height - padding * 2)}
          x2={width - padding}
          y2={padding + t * (height - padding * 2)}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth={1}
        />
      ))}
      {/* Area fill */}
      <motion.path
        d={areaD}
        fill="url(#lineGrad)"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      />
      {/* Line stroke */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="url(#lineStroke)"
        strokeWidth={2}
        strokeLinecap="round"
        pathLength={1}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.3, ease: 'easeInOut' }}
      />
      {/* Data points */}
      {points.map((pt, i) => (
        <motion.circle
          key={i}
          cx={pt.x}
          cy={pt.y}
          r={3}
          fill="#6366f1"
          stroke="#0a0a0c"
          strokeWidth={2}
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
        />
      ))}
    </svg>
  );
}

export function AnalyticsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="analytics" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="blob animate-float"
          style={{
            width: 600,
            height: 600,
            background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
            top: '10%',
            left: '-10%',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/20 text-sm text-indigo-300 mb-6">
            <BarChart2 size={13} className="text-indigo-400" />
            Аналитика и метрики
          </div>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            Данные, которые{' '}
            <span className="gradient-text">помогают расти</span>
          </h2>
          <p className="text-lg xl:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            Детальная аналитика использования платформы, тренды генераций
            и статистика по всем проектам в реальном времени.
          </p>
        </motion.div>

        <div ref={ref} className="space-y-5">
          {/* Row 1: Two charts */}
          <div className="grid lg:grid-cols-2 gap-5">
            {/* Generations chart */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-strong rounded-2xl border border-white/10 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-white">Генерации по месяцам</h3>
                  <p className="text-xs text-white/35 mt-0.5">Количество созданных документов</p>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium bg-emerald-500/10 px-2.5 py-1.5 rounded-lg border border-emerald-500/20">
                  <TrendingUp size={11} />
                  +23% к прошлому месяцу
                </div>
              </div>
              <BarChart
                data={generationsData}
                max={maxGen}
                color="from-indigo-500/60 to-indigo-500"
                label="Кол-во генераций"
                inView={inView}
              />
            </motion.div>

            {/* Tokens chart */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-strong rounded-2xl border border-white/10 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-white">Использование токенов</h3>
                  <p className="text-xs text-white/35 mt-0.5">Миллионов токенов в месяц</p>
                </div>
                <div className="flex items-center gap-1.5 text-purple-400 text-xs font-medium bg-purple-500/10 px-2.5 py-1.5 rounded-lg border border-purple-500/20">
                  <Sparkles size={11} />
                  GPT-4o
                </div>
              </div>
              <BarChart
                data={tokensData}
                max={maxTok}
                color="from-purple-500/60 to-purple-500"
                label="Млн токенов"
                inView={inView}
                unit="М"
              />
            </motion.div>
          </div>

          {/* Row 2: Line chart + Distribution */}
          <div className="grid lg:grid-cols-3 gap-5">
            {/* Trend line */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-2 glass-strong rounded-2xl border border-white/10 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-white">Тренд роста продуктивности</h3>
                  <p className="text-xs text-white/35 mt-0.5">Суммарное влияние на результаты работы</p>
                </div>
                <div className="flex items-center gap-3 text-xs text-white/30">
                  {['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'].map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>
              <LineChart data={generationsData} max={maxGen} inView={inView} />
              <div className="mt-4 grid grid-cols-3 gap-4 pt-4 border-t border-white/8">
                {[
                  { label: 'Среднее в день', value: '4.2 текста' },
                  { label: 'Пиковый день', value: '12 текстов' },
                  { label: 'Всего за 6 мес.', value: '496 текстов' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-sm font-semibold text-white">{stat.value}</div>
                    <div className="text-[10px] text-white/30 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Type distribution */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-strong rounded-2xl border border-white/10 p-6"
            >
              <h3 className="text-sm font-semibold text-white mb-1">По типам контента</h3>
              <p className="text-xs text-white/35 mb-6">Распределение генераций</p>

              {/* Donut SVG */}
              <div className="flex justify-center mb-6">
                <div className="relative w-28 h-28">
                  <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                    {(() => {
                      let offset = 0;
                      const r = 44;
                      const circ = 2 * Math.PI * r;
                      return typeDistribution.map((item, i) => {
                        const dashLen = (item.pct / 100) * circ;
                        const el = (
                          <motion.circle
                            key={i}
                            cx="60" cy="60" r={r}
                            fill="none"
                            strokeWidth="16"
                            stroke={`url(#grad${i})`}
                            strokeDasharray={`${dashLen} ${circ}`}
                            strokeDashoffset={-offset}
                            initial={{ strokeDasharray: `0 ${circ}` }}
                            animate={inView ? { strokeDasharray: `${dashLen} ${circ}` } : {}}
                            transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                          />
                        );
                        offset += dashLen + 2;
                        return el;
                      });
                    })()}
                    <defs>
                      {typeDistribution.map((_item, i) => {
                        const colors = [
                          ['#6366f1', '#3b82f6'],
                          ['#f97316', '#f59e0b'],
                          ['#10b981', '#14b8a6'],
                          ['#ec4899', '#f43f5e'],
                          ['#3b82f6', '#06b6d4'],
                        ];
                        return (
                          <linearGradient key={i} id={`grad${i}`} x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor={colors[i][0]} />
                            <stop offset="100%" stopColor={colors[i][1]} />
                          </linearGradient>
                        );
                      })}
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-lg font-bold text-white">496</div>
                    <div className="text-[9px] text-white/30">генераций</div>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {typeDistribution.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.color} flex-shrink-0`} />
                    <span className="text-xs text-white/60 flex-1">{item.label}</span>
                    <span className="text-xs font-medium text-white/80">{item.value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
