import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FileText, Search, Mail, Megaphone, Send, Share2,
  ArrowRight, Sparkles,
} from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'Генерация статей',
    description: 'Создавайте структурированные лонгриды, экспертные материалы и обзоры любой сложности за считанные секунды.',
    color: 'from-indigo-500 to-blue-500',
    glow: 'rgba(99,102,241,0.3)',
    tags: ['Блог', 'Лонгрид', 'Обзор'],
  },
  {
    icon: Search,
    title: 'SEO-контент',
    description: 'ИИ автоматически встраивает ключевые слова, формирует мета-теги и оптимизирует структуру для топ-10 Google.',
    color: 'from-emerald-500 to-teal-500',
    glow: 'rgba(16,185,129,0.3)',
    tags: ['SEO', 'Keywords', 'Meta'],
  },
  {
    icon: Mail,
    title: 'Email-рассылки',
    description: 'Персонализированные письма с высокой конверсией: приветственные, продающие, onboarding-серии и реактивация.',
    color: 'from-orange-500 to-amber-500',
    glow: 'rgba(249,115,22,0.3)',
    tags: ['Newsletter', 'Welcome', 'Продажи'],
  },
  {
    icon: Megaphone,
    title: 'Рекламные объявления',
    description: 'Тексты для Google Ads, Яндекс.Директ, таргетированной рекламы — с A/B вариациями и расчётом CTR.',
    color: 'from-pink-500 to-rose-500',
    glow: 'rgba(236,72,153,0.3)',
    tags: ['Google Ads', 'Яндекс', 'A/B'],
  },
  {
    icon: Send,
    title: 'Telegram-контент',
    description: 'Посты, анонсы, опросы и сторис для Telegram-каналов с учётом алгоритмов вовлечённости аудитории.',
    color: 'from-blue-500 to-cyan-500',
    glow: 'rgba(59,130,246,0.3)',
    tags: ['Telegram', 'Каналы', 'Посты'],
  },
  {
    icon: Share2,
    title: 'Социальные сети',
    description: 'Контент для ВКонтакте, Instagram, LinkedIn и TikTok с хэштегами, форматированием и расписанием.',
    color: 'from-purple-500 to-violet-500',
    glow: 'rgba(139,92,246,0.3)',
    tags: ['VK', 'Instagram', 'LinkedIn'],
  },
];

export function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob animate-pulse-glow" style={{
          width: 800, height: 800,
          background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/20 text-sm text-indigo-300 mb-6">
            <Sparkles size={13} className="text-indigo-400" />
            Все форматы в одном месте
          </div>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            Любой контент —{' '}
            <span className="gradient-text">за секунды</span>
          </h2>
          <p className="text-lg xl:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            Шесть специализированных модулей для создания профессионального
            контента под любую бизнес-задачу.
          </p>
        </motion.div>

        {/* Grid */}
        <div ref={ref} className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.09, ease: 'easeOut' }}
                className="group relative rounded-2xl p-8 border border-white/10 hover:border-white/18 transition-all duration-300 cursor-pointer overflow-hidden"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.025) 100%)' }}
                whileHover={{ y: -5 }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${feature.glow}, transparent 65%)` }} />

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-xl`}
                  style={{ boxShadow: `0 12px 32px ${feature.glow}` }}
                >
                  <Icon size={24} className="text-white" />
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-white/50 leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {feature.tags.map((tag) => (
                    <span key={tag}
                      className="px-3 py-1 rounded-lg bg-white/5 border border-white/8 text-xs text-white/40">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 text-sm font-medium text-indigo-400 group-hover:text-indigo-300 transition-colors">
                  Попробовать
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
