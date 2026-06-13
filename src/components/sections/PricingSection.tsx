import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Zap, Star, Building2, ArrowRight, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Старт',
    icon: Zap,
    price: '990',
    period: 'мес',
    description: 'Идеально для фрилансеров и блогеров, которые хотят попробовать AI-контент.',
    color: 'from-blue-500/20 to-indigo-500/20',
    borderColor: 'border-white/8',
    accentColor: 'text-blue-400',
    features: [
      '50 000 слов в месяц',
      '10 шаблонов',
      'GPT-3.5 Turbo',
      'История за 30 дней',
      '3 активных проекта',
      'Email-поддержка',
    ],
    cta: 'Начать бесплатно',
    ctaStyle: 'glass border border-white/10 text-white hover:bg-white/8',
    popular: false,
  },
  {
    name: 'Профессиональный',
    icon: Star,
    price: '2 490',
    period: 'мес',
    description: 'Для маркетологов, агентств и команд, которым нужен серьёзный инструмент.',
    color: 'from-indigo-600/30 to-purple-600/30',
    borderColor: 'border-indigo-500/40',
    accentColor: 'text-indigo-300',
    features: [
      '300 000 слов в месяц',
      'Все 50+ шаблонов',
      'GPT-4o + Claude 3.5',
      'История за 1 год',
      '20 активных проектов',
      'SEO-анализатор в реальном времени',
      'A/B тестирование текстов',
      'Приоритетная поддержка 24/7',
      'Командный доступ (до 5 человек)',
    ],
    cta: 'Выбрать тариф',
    ctaStyle: 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white shadow-2xl shadow-indigo-500/30',
    popular: true,
  },
  {
    name: 'Корпоративный',
    icon: Building2,
    price: 'Индивидуально',
    period: '',
    description: 'Для крупных компаний с высокой нагрузкой, особыми требованиями и SLA.',
    color: 'from-amber-500/15 to-orange-500/15',
    borderColor: 'border-white/8',
    accentColor: 'text-amber-400',
    features: [
      'Неограниченные слова',
      'Все шаблоны + кастомные',
      'Все модели ИИ + Fine-tuning',
      'Неограниченная история',
      'Неограниченные проекты',
      'Выделенный сервер',
      'SSO и корпоративная безопасность',
      'Персональный менеджер',
      'API-доступ и интеграции',
      'SLA 99.9% + поддержка 24/7',
    ],
    cta: 'Связаться с нами',
    ctaStyle: 'glass border border-amber-500/30 text-amber-400 hover:bg-amber-500/10',
    popular: false,
  },
];

export function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="blob animate-float-delayed"
          style={{
            width: 700,
            height: 700,
            background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
            bottom: '-20%',
            right: '-15%',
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
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/20 text-sm text-indigo-300 mb-6">
            <Sparkles size={13} className="text-indigo-400" />
            Прозрачное ценообразование
          </div>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            Выберите свой{' '}
            <span className="gradient-text">тариф</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Начните бесплатно и масштабируйтесь по мере роста.
            Без скрытых платежей. Отмена в любое время.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className="text-sm text-white/60">Ежемесячно</span>
            <div className="w-12 h-6 rounded-full glass border border-white/10 relative cursor-pointer">
              <div className="w-4 h-4 rounded-full bg-indigo-500 absolute top-1 left-1 transition-transform" />
            </div>
            <span className="text-sm text-white/60">
              Ежегодно{' '}
              <span className="text-emerald-400 font-medium">−20%</span>
            </span>
          </div>
        </motion.div>

        {/* Plans */}
        <div ref={ref} className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-2xl border ${plan.borderColor} overflow-hidden ${
                  plan.popular ? 'scale-[1.02] shadow-2xl shadow-indigo-500/20' : ''
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500" />
                )}

                <div className={`bg-gradient-to-b ${plan.color} p-6`}>
                  {plan.popular && (
                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 rounded-full bg-indigo-500/30 text-indigo-300 text-xs font-semibold border border-indigo-500/40">
                        Популярный
                      </span>
                    </div>
                  )}

                  {/* Plan header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl glass flex items-center justify-center ${plan.accentColor}`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="text-sm text-white/40 font-medium">{plan.name}</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    {plan.period ? (
                      <div className="flex items-end gap-1">
                        <span className="text-4xl font-bold text-white">{plan.price} ₽</span>
                        <span className="text-white/35 mb-1">/{plan.period}</span>
                      </div>
                    ) : (
                      <div className="text-2xl font-bold gradient-text-warm">{plan.price}</div>
                    )}
                    <p className="text-xs text-white/40 mt-2 leading-relaxed">{plan.description}</p>
                  </div>

                  <a
                    href="#"
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${plan.ctaStyle} cursor-pointer hover:scale-[1.02] active:scale-[0.98]`}
                  >
                    {plan.cta}
                    <ArrowRight size={14} />
                  </a>
                </div>

                {/* Features */}
                <div className="glass p-6 space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'bg-indigo-500/20' : 'bg-white/5'
                      }`}>
                        <Check size={9} className={plan.popular ? 'text-indigo-400' : 'text-white/40'} />
                      </div>
                      <span className="text-sm text-white/60">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center space-y-3"
        >
          <div className="flex items-center justify-center gap-6 flex-wrap text-xs text-white/30">
            {[
              '14 дней бесплатного пробного периода',
              'Отмена в любое время',
              'Оплата картой или счётом',
              'Безопасное соединение SSL',
            ].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <Check size={10} className="text-emerald-400" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
