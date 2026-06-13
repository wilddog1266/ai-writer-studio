import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  BookOpen, Search, Mail, Megaphone, ShoppingBag,
  Send, Calendar, Briefcase, ArrowRight, Sparkles, Star,
} from 'lucide-react';

const templates = [
  {
    icon: BookOpen,
    title: 'Статья для блога',
    description: 'Экспертная статья с заголовками, подзаголовками и SEO-структурой',
    color: 'from-indigo-500 to-blue-500',
    glow: 'rgba(99,102,241,0.2)',
    category: 'Контент',
    time: '~2 мин',
    rating: 4.9,
    uses: '12.4К',
  },
  {
    icon: Search,
    title: 'SEO-статья',
    description: 'Оптимизированный текст под ключевые запросы с метатегами',
    color: 'from-emerald-500 to-teal-500',
    glow: 'rgba(16,185,129,0.2)',
    category: 'SEO',
    time: '~3 мин',
    rating: 4.8,
    uses: '9.7К',
  },
  {
    icon: Mail,
    title: 'Email-рассылка',
    description: 'Продающее письмо с темой, преамбулой и призывом к действию',
    color: 'from-orange-500 to-amber-500',
    glow: 'rgba(249,115,22,0.2)',
    category: 'Email',
    time: '~1 мин',
    rating: 4.9,
    uses: '15.2К',
    badge: 'Топ',
  },
  {
    icon: Megaphone,
    title: 'Рекламный текст',
    description: 'Объявление для таргета или контекста с высоким CTR',
    color: 'from-pink-500 to-rose-500',
    glow: 'rgba(236,72,153,0.2)',
    category: 'Реклама',
    time: '~1 мин',
    rating: 4.7,
    uses: '8.1К',
  },
  {
    icon: ShoppingBag,
    title: 'Описание товара',
    description: 'Продающее описание для маркетплейсов и интернет-магазинов',
    color: 'from-violet-500 to-purple-500',
    glow: 'rgba(139,92,246,0.2)',
    category: 'E-comm',
    time: '~1 мин',
    rating: 4.8,
    uses: '11.3К',
  },
  {
    icon: Send,
    title: 'Telegram-пост',
    description: 'Вовлекающий пост для канала с хэштегами и форматированием',
    color: 'from-blue-500 to-cyan-500',
    glow: 'rgba(59,130,246,0.2)',
    category: 'Telegram',
    time: '~30 сек',
    rating: 4.9,
    uses: '18.6К',
    badge: 'Новинка',
  },
  {
    icon: Calendar,
    title: 'Контент-план',
    description: 'Готовый план публикаций на месяц для любой ниши',
    color: 'from-teal-500 to-green-500',
    glow: 'rgba(20,184,166,0.2)',
    category: 'Стратегия',
    time: '~5 мин',
    rating: 4.6,
    uses: '5.4К',
  },
  {
    icon: Briefcase,
    title: 'КП (коммерческое)',
    description: 'Профессиональное предложение с выгодами и условиями',
    color: 'from-amber-500 to-yellow-500',
    glow: 'rgba(245,158,11,0.2)',
    category: 'B2B',
    time: '~4 мин',
    rating: 4.7,
    uses: '6.8К',
  },
];

export function TemplatesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="templates" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob animate-float-delayed" style={{
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)',
          top: '15%', left: '-8%',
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/20 text-sm text-purple-300 mb-6">
            <Sparkles size={13} className="text-purple-400" />
            Более 50 профессиональных шаблонов
          </div>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            Готовые шаблоны для{' '}
            <span className="gradient-text">любой задачи</span>
          </h2>
          <p className="text-lg xl:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            Выберите шаблон, заполните бриф и получите профессиональный текст.
            Без промпт-инжиниринга.
          </p>
        </motion.div>

        {/* Grid */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {templates.map((tpl, i) => {
            const Icon = tpl.icon;
            return (
              <motion.div
                key={tpl.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07, ease: 'easeOut' }}
                className="group relative rounded-2xl p-6 border border-white/10 hover:border-white/18 transition-all duration-300 cursor-pointer overflow-hidden"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.025) 100%)' }}
                whileHover={{ y: -4 }}
              >
                {/* Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${tpl.glow}, transparent 65%)` }} />

                {/* Badge */}
                {tpl.badge && (
                  <div className="absolute top-4 right-4">
                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                      tpl.badge === 'Топ'
                        ? 'bg-amber-500/15 text-amber-400 border-amber-500/25'
                        : 'bg-indigo-500/15 text-indigo-300 border-indigo-500/25'
                    }`}>{tpl.badge}</span>
                  </div>
                )}

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tpl.color} flex items-center justify-center mb-5`}
                  style={{ boxShadow: `0 8px 24px ${tpl.glow}` }}>
                  <Icon size={20} className="text-white" />
                </div>

                <div className="mb-2">
                  <span className="text-[10px] font-medium text-white/25 uppercase tracking-widest bg-white/4 px-2 py-0.5 rounded">
                    {tpl.category}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-white mb-2">{tpl.title}</h3>
                <p className="text-xs text-white/45 leading-relaxed mb-5">{tpl.description}</p>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-white/25">
                  <div className="flex items-center gap-1">
                    <Star size={10} className="text-amber-400 fill-amber-400" />
                    <span className="text-white/50">{tpl.rating}</span>
                    <span className="ml-1">{tpl.uses}</span>
                  </div>
                  <span>{tpl.time}</span>
                </div>

                {/* Hover action */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0a0a0c]/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <button className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-xs font-semibold text-white">
                    Использовать <ArrowRight size={11} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* See all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-10"
        >
          <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass border border-white/10 text-sm text-white/55 hover:text-white hover:border-white/20 transition-all duration-200 cursor-pointer">
            Посмотреть все шаблоны <ArrowRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
