import { motion } from 'framer-motion';
import { Zap, ArrowRight, Shield, Clock, Sparkles } from 'lucide-react';

export function CTASection() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="blob animate-pulse-glow"
          style={{
            width: 800,
            height: 800,
            background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
        {/* Decorative lines */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(99,102,241,1) 1px, transparent 1px),
              radial-gradient(circle at 75% 75%, rgba(139,92,246,1) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/30 text-sm text-indigo-300 mb-8">
            <Sparkles size={13} className="text-indigo-400" />
            Начните прямо сейчас — это бесплатно
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
            Готовы создавать контент{' '}
            <span className="gradient-text">на новом уровне?</span>
          </h2>

          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
            Присоединитесь к 500 000+ профессионалов, которые уже пишут быстрее,
            лучше и больше с помощью AI Writer Studio.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-10 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold text-lg transition-all duration-200 shadow-2xl shadow-indigo-500/40 glow-accent cursor-pointer"
            >
              <Zap size={20} />
              Попробовать бесплатно 14 дней
            </motion.a>
            <motion.a
              href="#pricing"
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-2 px-8 py-4 rounded-xl glass border border-white/10 text-white/70 font-medium hover:text-white hover:border-white/20 transition-all duration-200 cursor-pointer"
            >
              Посмотреть тарифы
              <ArrowRight size={16} />
            </motion.a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/30">
            {[
              { icon: Shield, text: 'Без ввода карты' },
              { icon: Clock, text: '14 дней бесплатно' },
              { icon: Zap, text: 'Отмена в любое время' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={14} className="text-white/25" />
                {text}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom logos strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 pt-10 border-t border-white/8"
        >
          <p className="text-xs text-white/20 mb-6 uppercase tracking-widest">
            Используют в своей работе
          </p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {['Яндекс', 'Тинькофф', 'Озон', 'ВКонтакте', 'Авито', 'Сбер'].map((company) => (
              <span key={company} className="text-white/20 font-semibold text-sm tracking-wide hover:text-white/40 transition-colors cursor-default">
                {company}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
