import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: 'Анастасия Волкова',
    role: 'Контент-директор',
    company: 'Digital Agency Pro',
    avatar: 'АВ',
    avatarColor: 'from-indigo-500 to-purple-600',
    rating: 5,
    text: 'AI Writer Studio изменил наш подход к созданию контента полностью. Раньше на одну SEO-статью уходило 4-6 часов. Теперь — 20 минут. Качество текстов на уровне опытного копирайтера, а SEO-score стабильно выше 90. Мы увеличили выпуск контента в 8 раз без расширения команды.',
    tag: 'SEO-контент',
    result: '8× больше контента',
  },
  {
    name: 'Михаил Соколов',
    role: 'Основатель',
    company: 'SaaS-стартап Taskly',
    avatar: 'МС',
    avatarColor: 'from-emerald-500 to-teal-600',
    rating: 5,
    text: 'Использую для написания email-рассылок и продающих страниц. За первый месяц конверсия в покупку выросла с 2.1% до 4.8% — просто сменил тексты на сгенерированные платформой. Особенно нравится функция A/B тестирования вариантов прямо внутри редактора.',
    tag: 'Email-маркетинг',
    result: '+129% конверсия',
  },
  {
    name: 'Екатерина Дмитриева',
    role: 'SMM-менеджер',
    company: 'Cosmo Beauty',
    avatar: 'ЕД',
    avatarColor: 'from-pink-500 to-rose-600',
    rating: 5,
    text: 'Ведём 5 Telegram-каналов и 3 Instagram-аккаунта одновременно. AI Writer Studio помогает генерировать уникальный контент для каждого, учитывая разную аудиторию и стиль общения. Шаблон "Telegram-пост" — просто магия. Вовлечённость выросла на 67%.',
    tag: 'Соцсети',
    result: '+67% вовлечённость',
  },
  {
    name: 'Дмитрий Краснов',
    role: 'Директор по маркетингу',
    company: 'RetailMax',
    avatar: 'ДК',
    avatarColor: 'from-amber-500 to-orange-600',
    rating: 5,
    text: 'Корпоративный тариф оправдал себя уже в первые две недели. Описания 3000+ товаров для маркетплейса создали за 3 дня, тогда как вручную это заняло бы 4 месяца. Техподдержка отвечает за 20 минут, интеграция с нашей CRM прошла без проблем. Рекомендую всем ecommerce-командам.',
    tag: 'E-commerce',
    result: '3000 описаний за 3 дня',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} className="text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="blob animate-float"
          style={{
            width: 600,
            height: 600,
            background: 'radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)',
            top: '30%',
            right: '-10%',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-amber-500/20 text-sm text-amber-300 mb-6">
            <Star size={13} className="text-amber-400 fill-amber-400" />
            Более 500+ пятизвёздочных отзывов
          </div>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            Нам доверяют{' '}
            <span className="gradient-text">профессионалы</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Реальные результаты реальных компаний — от стартапов до корпораций.
          </p>
        </motion.div>

        {/* Overall rating */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-center gap-8 mb-12 flex-wrap"
        >
          {[
            { platform: 'Product Hunt', score: '4.9/5', count: '312 отзывов' },
            { platform: 'G2', score: '4.8/5', count: '198 отзывов' },
            { platform: 'Trustpilot', score: '4.9/5', count: '94 отзыва' },
          ].map((r) => (
            <div key={r.platform} className="flex items-center gap-3 glass px-5 py-3 rounded-xl border border-white/8">
              <div>
                <div className="text-xs text-white/30">{r.platform}</div>
                <div className="text-base font-bold text-white">{r.score}</div>
              </div>
              <div className="h-8 w-px bg-white/8" />
              <div>
                <StarRating count={5} />
                <div className="text-[10px] text-white/25 mt-0.5">{r.count}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Cards */}
        <div ref={ref} className="grid md:grid-cols-2 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl p-7 border border-white/10 hover:border-white/18 transition-all duration-300 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.025) 100%)' }}
            >
              {/* Quote icon */}
              <div className="absolute top-5 right-5 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={48} className="text-indigo-400" />
              </div>

              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/40 mt-0.5">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>
                <StarRating count={t.rating} />
              </div>

              {/* Text */}
              <p className="text-sm text-white/60 leading-relaxed mb-5">
                "{t.text}"
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-white/8">
                <span className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-white/40">
                  {t.tag}
                </span>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <Sparkles size={11} />
                  {t.result}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
