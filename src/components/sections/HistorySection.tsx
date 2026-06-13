import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FileText, Search, Mail, Megaphone, Send, Share2,
  Download, Copy, Trash2, Eye, Filter, SlidersHorizontal,
} from 'lucide-react';

const typeIcons: Record<string, React.ElementType> = {
  'SEO-статья': Search, 'Email': Mail, 'Реклама': Megaphone,
  'Telegram': Send, 'Статья': FileText, 'Соцсети': Share2,
};

const typeColors: Record<string, string> = {
  'SEO-статья': 'bg-emerald-500/12 text-emerald-400 border-emerald-500/20',
  'Email': 'bg-orange-500/12 text-orange-400 border-orange-500/20',
  'Реклама': 'bg-pink-500/12 text-pink-400 border-pink-500/20',
  'Telegram': 'bg-blue-500/12 text-blue-400 border-blue-500/20',
  'Статья': 'bg-indigo-500/12 text-indigo-400 border-indigo-500/20',
  'Соцсети': 'bg-purple-500/12 text-purple-400 border-purple-500/20',
};

const rows = [
  { id: 1, title: 'SEO-статья: Лучшие инструменты для удалённой работы 2025', type: 'SEO-статья', project: 'Блог компании', words: 2340, date: '14 июн 2025', status: 'published' },
  { id: 2, title: 'Email: Добро пожаловать в AI Writer Studio!', type: 'Email', project: 'Email-кампании', words: 480, date: '13 июн 2025', status: 'sent' },
  { id: 3, title: 'Рекламный текст: Ремонт iPhone — быстро и дёшево', type: 'Реклама', project: 'Таргет', words: 140, date: '13 июн 2025', status: 'published' },
  { id: 4, title: 'Серия постов для Telegram-канала о маркетинге (10 шт.)', type: 'Telegram', project: 'TG-канал', words: 1200, date: '12 июн 2025', status: 'draft' },
  { id: 5, title: 'Обзор: Тренды диджитал-маркетинга в 2025 году', type: 'Статья', project: 'Блог компании', words: 3100, date: '11 июн 2025', status: 'published' },
  { id: 6, title: 'Контент для Instagram: 7 постов про продуктивность', type: 'Соцсети', project: 'SMM', words: 850, date: '10 июн 2025', status: 'scheduled' },
];

const statusCfg: Record<string, { label: string; cls: string }> = {
  published:  { label: 'Опубликовано', cls: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  sent:       { label: 'Отправлено',   cls: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
  draft:      { label: 'Черновик',     cls: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  scheduled:  { label: 'Запланировано',cls: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
};

export function HistorySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="history" className="relative py-32 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/20 text-sm text-blue-300 mb-6">
            <FileText size={13} className="text-blue-400" />
            История генераций
          </div>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            Все созданные{' '}
            <span className="gradient-text">документы</span>{' '}
            в одном месте
          </h2>
          <p className="text-lg xl:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            Полная история генераций с поиском, фильтрацией и управлением.
            Никогда не потеряете ни один текст.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="glass-strong rounded-2xl border border-white/10 overflow-hidden"
        >
          {/* Toolbar */}
          <div className="px-8 py-5 border-b border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <h3 className="text-sm font-semibold text-white">Документы</h3>
              <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-400 text-xs font-medium border border-indigo-500/25">
                {rows.length} файлов
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass border border-white/8 text-xs text-white/45 hover:text-white transition-colors cursor-pointer">
                <Filter size={12} /> Фильтр
              </button>
              <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass border border-white/8 text-xs text-white/45 hover:text-white transition-colors cursor-pointer">
                <SlidersHorizontal size={12} /> Сортировка
              </button>
              <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500/15 border border-indigo-500/25 text-xs text-indigo-300 hover:bg-indigo-500/25 transition-colors cursor-pointer">
                <Download size={12} /> Экспорт
              </button>
            </div>
          </div>

          {/* Table header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-3.5 border-b border-white/5 text-[11px] font-medium text-white/20 uppercase tracking-wider">
            <div className="col-span-5">Название</div>
            <div className="col-span-2">Тип</div>
            <div className="col-span-1 text-right">Слов</div>
            <div className="col-span-2">Дата</div>
            <div className="col-span-2">Статус</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-white/5">
            {rows.map((row, i) => {
              const TypeIcon = typeIcons[row.type] ?? FileText;
              const { label, cls } = statusCfg[row.status];
              return (
                <motion.div
                  key={row.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-8 py-5 hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <div className="md:col-span-5 flex items-center gap-4 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center flex-shrink-0">
                      <TypeIcon size={14} className="text-white/35" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm text-white/70 truncate group-hover:text-white transition-colors">{row.title}</div>
                      <div className="text-xs text-white/20 mt-0.5">{row.project}</div>
                    </div>
                  </div>
                  <div className="md:col-span-2 flex items-center">
                    <span className={`text-xs px-2.5 py-1 rounded-lg border ${typeColors[row.type]}`}>{row.type}</span>
                  </div>
                  <div className="md:col-span-1 flex items-center md:justify-end">
                    <span className="text-sm text-white/40 tabular-nums">{row.words.toLocaleString('ru')}</span>
                  </div>
                  <div className="md:col-span-2 flex items-center">
                    <span className="text-xs text-white/30">{row.date}</span>
                  </div>
                  <div className="md:col-span-2 flex items-center justify-between gap-2">
                    <span className={`text-xs px-2.5 py-1 rounded-lg border ${cls}`}>{label}</span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {[Eye, Copy, Download, Trash2].map((Icon, j) => (
                        <button key={j}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            j === 3 ? 'text-rose-500/40 hover:text-rose-400' : 'text-white/25 hover:text-white/60'
                          } hover:bg-white/6`}>
                          <Icon size={12} />
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="px-8 py-5 border-t border-white/8 flex items-center justify-between text-xs text-white/25 bg-white/[0.01]">
            <span>Показано 6 из 1 247 документов</span>
            <div className="flex items-center gap-1.5">
              {['Назад', '1', '2', '3', 'Вперёд'].map((p) => (
                <button key={p}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    p === '1'
                      ? 'bg-indigo-500/20 border border-indigo-500/30 text-indigo-400'
                      : 'glass border border-white/8 hover:text-white/60'
                  }`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
