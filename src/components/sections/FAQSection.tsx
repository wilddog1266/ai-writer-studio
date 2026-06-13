import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Насколько качественные тексты генерирует AI Writer Studio?',
    a: 'AI Writer Studio использует самые продвинутые модели — GPT-4o и Claude 3.5 Sonnet. Тексты получаются грамотными, структурированными и адаптированными под конкретную задачу. Для SEO-статей встроен анализатор ключевых слов с оценкой качества. Более 90% пользователей публикуют тексты с минимальной правкой или вообще без неё.',
  },
  {
    q: 'Уникальны ли генерируемые тексты?',
    a: 'Да. Каждый текст генерируется уникально, на основе вашего запроса и контекста. Уникальность проверена по системам Turnitin, Text.ru и Advego — стабильно 95-100%. Система никогда не повторяет ранее сгенерированный контент других пользователей.',
  },
  {
    q: 'Можно ли использовать сервис командой?',
    a: 'Конечно! На тарифе Профессиональный доступно до 5 пользователей, на Корпоративном — неограниченное количество. У каждого члена команды своя роль (администратор, редактор, автор), общие проекты и история генераций. Есть функция комментирования и согласования текстов внутри платформы.',
  },
  {
    q: 'Какие языки поддерживает платформа?',
    a: 'Основной язык — русский, но платформа отлично работает с украинским, английским, немецким, французским, испанским, китайским и ещё 25+ языками. Можно генерировать контент на одном языке, а потом перевести на другой с сохранением стиля и смысла.',
  },
  {
    q: 'Есть ли бесплатный период или пробный доступ?',
    a: 'Да! Мы предоставляем 14 дней полного доступа к тарифу Профессиональный абсолютно бесплатно, без ввода платёжных данных. В пробный период входят все функции: все модели ИИ, все шаблоны, аналитика. После окончания пробного периода вы выбираете подходящий тариф или продолжаете на бесплатном с ограничениями.',
  },
  {
    q: 'Как обстоит дело с безопасностью и конфиденциальностью данных?',
    a: 'Безопасность данных — наш главный приоритет. Все данные передаются по зашифрованному каналу HTTPS/TLS 1.3. Ваши тексты не используются для обучения моделей. Серверы расположены в России и соответствуют требованиям ФЗ-152. Для корпоративных клиентов доступен on-premise вариант развёртывания.',
  },
  {
    q: 'Есть ли API для интеграции с другими системами?',
    a: 'Да, REST API доступен на тарифах Профессиональный и Корпоративный. Также есть готовые интеграции с Notion, WordPress, Tilda, amoCRM, Bitrix24, Google Docs и Telegram. Документация с примерами кода на Python, JavaScript, PHP доступна в нашем developer-портале.',
  },
  {
    q: 'Что происходит, если я исчерпаю лимит токенов?',
    a: 'При приближении к лимиту (85% использования) вы получите уведомление по email. Можно докупить дополнительные токены в любой момент — от 1 млн токенов. Также доступно автоматическое пополнение при превышении порога. Тексты, которые уже сгенерированы, остаются доступны вне зависимости от лимита.',
  },
];

function FAQItem({ item, index }: { item: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        open ? 'border-indigo-500/30' : 'border-white/10 hover:border-white/18'
      }`}
      style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.025) 100%)' }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 p-6 text-left cursor-pointer"
        aria-expanded={open}
      >
        <span className={`text-sm font-medium leading-relaxed transition-colors ${
          open ? 'text-white' : 'text-white/70'
        }`}>
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className={`flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
            open ? 'bg-indigo-500/20 text-indigo-400' : 'bg-white/5 text-white/30'
          }`}
        >
          <ChevronDown size={14} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-6 text-sm text-white/55 leading-relaxed border-t border-white/5 pt-4">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="relative py-32 overflow-hidden">
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-sm text-white/50 mb-6">
            <HelpCircle size={13} className="text-white/40" />
            Часто задаваемые вопросы
          </div>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            Есть{' '}
            <span className="gradient-text">вопросы?</span>
          </h2>
          <p className="text-lg text-white/50">
            Собрали ответы на самые популярные вопросы. Не нашли своего —
            напишите нам в чат.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-sm text-white/40 mb-4">Остались вопросы?</p>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-sm text-white/60 hover:text-white hover:border-white/20 transition-all duration-200 cursor-pointer"
          >
            Написать в поддержку
          </a>
        </motion.div>
      </div>
    </section>
  );
}
