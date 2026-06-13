import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FileText, Cpu, FolderOpen, Clock,
  TrendingUp, TrendingDown, Sparkles, BarChart3, ArrowUpRight,
} from 'lucide-react';

const kpiCards = [
  {
    icon: FileText,
    label: 'Сгенерировано текстов',
    value: '1 247',
    change: '+23%',
    up: true,
    sub: 'в этом месяце',
    color: 'from-indigo-500 to-blue-500',
    glow: 'rgba(99,102,241,0.25)',
  },
  {
    icon: Cpu,
    label: 'Использовано токенов',
    value: '4.2М',
    change: '+18%',
    up: true,
    sub: 'из 10М лимита',
    color: 'from-purple-500 to-violet-500',
    glow: 'rgba(139,92,246,0.25)',
  },
  {
    icon: FolderOpen,
    label: 'Активные проекты',
    value: '14',
    change: '+3',
    up: true,
    sub: 'из 20 доступных',
    color: 'from-emerald-500 to-teal-500',
    glow: 'rgba(16,185,129,0.25)',
  },
  {
    icon: Clock,
    label: 'Экономия времени',
    value: '86 ч',
    change: '+41%',
    up: true,
    sub: 'за текущий месяц',
    color: 'from-orange-500 to-amber-500',
    glow: 'rgba(249,115,22,0.25)',
  },
];

const recentActivity = [
  { title: 'SEO-статья о удалённой работе', type: 'SEO', time: '5 мин назад', words: 1850, status: 'published' },
  { title: 'Email для онбординга пользователей', type: 'Email', time: '1 час назад', words: 420, status: 'sent' },
  { title: 'Контент-план для Telegram-канала', type: 'Стратегия', time: '3 часа назад', words: 680, status: 'completed' },
  { title: 'Рекламный текст для Google Ads', type: 'Реклама', time: 'вчера', words: 150, status: 'draft' },
  { title: 'Обзор топ-10 инструментов маркетинга', type: 'Статья', time: 'вчера', words: 2100, status: 'published' },
];

const projectStats = [
  { name: 'Блог компании', docs: 34, color: 'bg-indigo-500', width: '68%' },
  { name: 'Email-кампании', docs: 28, color: 'bg-purple-500', width: '54%' },
  { name: 'SEO-статьи', docs: 19, color: 'bg-emerald-500', width: '44%' },
  { name: 'Социальные сети', docs: 47, color: 'bg-orange-500', width: '82%' },
];

const statusStyles: Record<string, string> = {
  published: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  sent: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  completed: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
  draft: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
};

const statusLabels: Record<string, string> = {
  published: 'Опубликовано',
  sent: 'Отправлено',
  completed: 'Готово',
  draft: 'Черновик',
};

export function DashboardSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="dashboard" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob animate-pulse-glow" style={{
          width: 900, height: 900,
          background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)',
          top: '50%', right: '-20%', transform: 'translateY(-50%)',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/20 text-sm text-indigo-300 mb-6">
            <BarChart3 size={13} className="text-indigo-400" />
            Личный кабинет
          </div>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            Умный{' '}
            <span className="gradient-text">дашборд</span>{' '}
            для&nbsp;продуктивности
          </h2>
          <p className="text-lg xl:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            Отслеживайте прогресс, управляйте проектами и анализируйте
            использование в едином интерфейсе.
          </p>
        </motion.div>

        {/* Dashboard card */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-strong rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-black/40"
        >
          {/* Top bar */}
          <div className="px-8 py-5 border-b border-white/8 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Sparkles size={15} className="text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Добро пожаловать, Алексей!</div>
                <div className="text-xs text-white/35">Профессиональный тариф · обновлено только что</div>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300">
              Июнь 2025
            </div>
          </div>

          {/* KPI Cards */}
          <div className="p-8 grid grid-cols-2 lg:grid-cols-4 gap-5 border-b border-white/8">
            {kpiCards.map((card, i) => {
              const Icon = card.icon;
              const Trend = card.up ? TrendingUp : TrendingDown;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="relative group rounded-2xl p-5 border border-white/10 hover:border-white/18 transition-all duration-300 overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)' }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${card.glow}, transparent 70%)` }} />

                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}
                      style={{ boxShadow: `0 8px 24px ${card.glow}` }}>
                      <Icon size={17} className="text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-semibold ${card.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                      <Trend size={11} />
                      {card.change}
                    </div>
                  </div>

                  <div className="text-2xl font-bold text-white mb-1">{card.value}</div>
                  <div className="text-xs text-white/40 leading-tight">{card.label}</div>
                  <div className="text-[11px] text-white/20 mt-1">{card.sub}</div>
                </motion.div>
              );
            })}
          </div>

          {/* Content area */}
          <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/8">
            {/* Recent activity */}
            <div className="lg:col-span-2 p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-semibold text-white">Последние генерации</h3>
                <button className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer">
                  Все документы <ArrowUpRight size={11} />
                </button>
              </div>
              <div className="space-y-2">
                {recentActivity.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                    className="group flex items-center gap-4 p-4 rounded-xl hover:bg-white/4 transition-colors cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center flex-shrink-0">
                      <FileText size={14} className="text-white/35" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-white/70 truncate group-hover:text-white transition-colors">
                        {item.title}
                      </div>
                      <div className="text-xs text-white/25 mt-0.5">
                        {item.words.toLocaleString('ru')} слов · {item.time}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-white/30">{item.type}</span>
                      <span className={`text-xs px-2.5 py-1 rounded-lg border ${statusStyles[item.status]}`}>
                        {statusLabels[item.status]}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-semibold text-white">Проекты</h3>
                <button className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer">Управление</button>
              </div>

              <div className="space-y-5">
                {projectStats.map((proj, i) => (
                  <motion.div key={proj.name}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-white/60">{proj.name}</span>
                      <span className="text-xs text-white/30">{proj.docs} doc</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${proj.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={inView ? { width: proj.width } : { width: 0 }}
                        transition={{ duration: 0.9, delay: 0.5 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-white/35">Токены в этом цикле</span>
                  <span className="text-xs text-white/40">4.2М / 10М</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={inView ? { width: '42%' } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                  />
                </div>
                <div className="text-[11px] text-white/20 mt-1.5">42% использовано</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
