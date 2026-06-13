import { motion } from 'framer-motion';
import { Play, ArrowRight, Sparkles, Zap, TrendingUp, CheckCircle2 } from 'lucide-react';

const stats = [
  { value: '10×', label: 'Быстрее' },
  { value: '500К+', label: 'Пользователей' },
  { value: '99.9%', label: 'Uptime' },
];

const trustBadges = ['GPT-4o', 'Claude 3.5', 'SEO-анализ', 'A/B тест'];

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: 'easeOut' as const },
});

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* ── Background ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob animate-float" style={{
          width: 750, height: 750,
          background: 'radial-gradient(circle, rgba(99,102,241,0.20) 0%, transparent 65%)',
          top: '-18%', left: '-12%',
        }} />
        <div className="blob animate-float-delayed" style={{
          width: 650, height: 650,
          background: 'radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 65%)',
          top: '25%', right: '-8%',
        }} />
        <div className="blob" style={{
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(168,85,247,0.10) 0%, transparent 70%)',
          bottom: '5%', left: '38%',
          animation: 'float 14s ease-in-out infinite reverse',
        }} />
        {/* Dot grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }} />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── LEFT ── */}
          <div>
            {/* Badge */}
            <motion.div {...fade(0.05)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/25 bg-indigo-500/8 text-sm text-indigo-300 mb-8"
            >
              <Sparkles size={13} className="text-indigo-400" />
              GPT-4o + Claude 3.5 — теперь доступны
              <ArrowRight size={12} />
            </motion.div>

            {/* Headline */}
            <motion.h1 {...fade(0.15)}
              className="text-5xl md:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6"
            >
              Создавайте контент{' '}
              <span className="gradient-text">в&nbsp;10&nbsp;раз быстрее</span>{' '}
              с&nbsp;ИИ
            </motion.h1>

            {/* Description */}
            <motion.p {...fade(0.28)}
              className="text-lg xl:text-xl text-white/55 leading-relaxed mb-8 max-w-xl"
            >
              Генерация статей, рекламных текстов, email-рассылок, SEO-контента
              и публикаций для социальных сетей — в одном месте.
            </motion.p>

            {/* Trust chips */}
            <motion.div {...fade(0.38)}
              className="flex flex-wrap gap-2 mb-10"
            >
              {trustBadges.map((b) => (
                <span key={b}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/6 border border-white/10 text-xs text-white/60 font-medium">
                  <CheckCircle2 size={11} className="text-emerald-400" />
                  {b}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div {...fade(0.48)} className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold text-base transition-all duration-300 shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Zap size={18} />
                Попробовать бесплатно
              </a>
              <a href="#chat-demo"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl border border-white/12 bg-white/5 hover:bg-white/8 hover:border-white/20 text-white font-medium text-base transition-all duration-200 cursor-pointer group"
              >
                <Play size={16} className="text-indigo-400 group-hover:text-indigo-300" />
                Смотреть демо
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-10 pt-8 border-t border-white/8"
            >
              {stats.map((s) => (
                <div key={s.value}>
                  <div className="text-3xl xl:text-4xl font-bold gradient-text">{s.value}</div>
                  <div className="text-xs text-white/40 mt-1 font-medium">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT — AI Interface ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            {/* Ambient glow */}
            <div className="absolute -inset-8 bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-transparent rounded-3xl blur-3xl" />

            {/* Main window */}
            <div className="relative rounded-2xl overflow-hidden border border-white/12 shadow-2xl shadow-black/60"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)' }}>

              {/* Title bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/8 bg-white/[0.025]">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/70" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                </div>
                <div className="flex items-center gap-2 text-xs text-white/30">
                  <Sparkles size={11} className="text-indigo-400" /> AI Writer Studio
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] text-white/25">Online</span>
                </div>
              </div>

              {/* Tab bar */}
              <div className="flex items-center gap-1 px-5 py-3 border-b border-white/6 bg-white/[0.01]">
                {['Статья', 'SEO', 'Email', 'Реклама'].map((tab, i) => (
                  <button key={tab}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      i === 0
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        : 'text-white/25 hover:text-white/50'
                    }`}>{tab}</button>
                ))}
              </div>

              <div className="p-6 space-y-5">
                {/* Prompt */}
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/20 font-medium mb-2">Запрос</p>
                  <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-sm text-white/65 leading-relaxed">
                    Напиши SEO-статью о преимуществах удалённой работы для IT-специалистов
                  </div>
                </div>

                {/* Settings */}
                <div className="flex flex-wrap gap-2">
                  {[['Тон:', 'Профессиональный'], ['Длина:', '1500 слов'], ['Язык:', 'Русский']].map(([k, v]) => (
                    <div key={k} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/8 text-xs">
                      <span className="text-white/25">{k}</span>
                      <span className="text-white/55">{v}</span>
                    </div>
                  ))}
                </div>

                {/* Result preview */}
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/20 font-medium mb-3 flex items-center gap-1.5">
                    <TrendingUp size={10} className="text-emerald-400" /> Результат
                  </p>
                  <div className="space-y-2.5">
                    {[100, 90, 82, 100, 72, 58].map((w, i) => (
                      <div key={i} className="h-3 rounded-full"
                        style={{ width: `${w}%`, background: `rgba(255,255,255,${i % 2 === 0 ? 0.11 : 0.06})` }} />
                    ))}
                    <div className="flex items-center gap-1">
                      <div className="h-3 bg-white/7 rounded-full w-24" />
                      <div className="w-0.5 h-4 bg-indigo-400 rounded-full animate-blink" />
                    </div>
                  </div>
                </div>

                {/* Action bar */}
                <div className="flex items-center justify-between pt-2 border-t border-white/6">
                  <div className="text-xs text-white/20 space-x-3">
                    <span>1&thinsp;247 слов</span>
                    <span className="text-emerald-400/60">SEO 94/100</span>
                  </div>
                  <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-xs font-semibold text-white hover:scale-105 transition-transform">
                    <ArrowRight size={11} /> Скопировать
                  </button>
                </div>
              </div>
            </div>

            {/* Floating card — left */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-14 top-[32%] rounded-2xl px-5 py-4 border border-white/12 shadow-2xl"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.04) 100%)' }}
            >
              <div className="text-[11px] text-white/30 mb-1.5">Сегодня создано</div>
              <div className="text-3xl font-bold text-white">47</div>
              <div className="text-xs text-emerald-400 font-medium mt-0.5">текстов</div>
            </motion.div>

            {/* Floating card — right */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute -right-12 bottom-[26%] rounded-2xl px-5 py-4 border border-white/12 shadow-2xl"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.04) 100%)' }}
            >
              <div className="text-[11px] text-white/30 mb-1.5">Экономия времени</div>
              <div className="text-3xl font-bold gradient-text">89%</div>
              <div className="text-[11px] text-white/25 mt-0.5">vs ручное написание</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
