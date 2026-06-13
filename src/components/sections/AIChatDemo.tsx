import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, User, Copy, ThumbsUp, ThumbsDown, RotateCcw, Settings2 } from 'lucide-react';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'user',
    content: 'Напиши продающий текст для сервиса ремонта ноутбуков',
  },
  {
    id: 2,
    role: 'assistant',
    content: `**Верните ноутбук к жизни за 2 часа — без переплат и очередей**

Ваш ноутбук завис, не включается или работает медленно? Мы знаем, как это раздражает — особенно когда горят дедлайны.

**Почему выбирают нас:**

✅ **Диагностика за 30 минут** — бесплатно, прямо при вас
✅ **Ремонт в день обращения** — 94% задач решаем за 1–2 часа
✅ **Гарантия 12 месяцев** — на все виды работ и запасные части
✅ **Оригинальные комплектующие** — только сертифицированные детали

**Что мы ремонтируем:**
— Замена матрицы, клавиатуры, батареи
— Чистка от пыли и замена термопасты
— Восстановление данных после сбоев
— Удаление вирусов и настройка системы

🎁 При заказе через сайт — скидка **15%** на первый ремонт

📞 Позвоните прямо сейчас — уже сегодня ваш ноутбук будет как новый.`,
  },
];

const suggestedPrompts = [
  'Создай email для онлайн-магазина одежды',
  'Напиши SEO-статью о криптовалютах',
  'Сгенерируй 5 идей постов для Telegram',
];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-5 py-4">
      {[0, 1, 2].map((i) => (
        <motion.div key={i} className="w-2 h-2 rounded-full bg-indigo-400"
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }} />
      ))}
    </div>
  );
}

function MessageBubble({ message, isNew }: { message: Message; isNew?: boolean }) {
  const isUser = message.role === 'user';

  const renderContent = (text: string) =>
    text.split('\n').map((line, i) => {
      if (line === '') return <div key={i} className="h-2" />;
      const parts = line.split(/\*\*(.*?)\*\*/g);
      const hasFormatting = parts.length > 1;
      const content = hasFormatting
        ? parts.map((p, j) => j % 2 === 1 ? <strong key={j} className="font-semibold text-white">{p}</strong> : p)
        : line;
      return <p key={i} className="text-white/75 text-sm leading-relaxed">{content}</p>;
    });

  return (
    <motion.div
      initial={isNew ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className={`w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center ${
        isUser ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
               : 'bg-gradient-to-br from-emerald-500 to-teal-600'
      }`}>
        {isUser ? <User size={15} className="text-white" /> : <Sparkles size={15} className="text-white" />}
      </div>

      <div className={`max-w-[80%] flex flex-col gap-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`px-5 py-4 rounded-2xl text-sm ${
          isUser
            ? 'bg-indigo-500/15 border border-indigo-500/25 text-white/90 rounded-tr-sm'
            : 'glass border border-white/8 rounded-tl-sm'
        }`}>
          {isUser
            ? <p className="text-white/90">{message.content}</p>
            : <div className="space-y-0.5">{renderContent(message.content)}</div>
          }
        </div>

        {!isUser && (
          <div className="flex items-center gap-1 mt-0.5">
            {[Copy, ThumbsUp, ThumbsDown, RotateCcw].map((Icon, j) => (
              <button key={j}
                className="p-1.5 rounded-lg text-white/20 hover:text-white/50 hover:bg-white/5 transition-all cursor-pointer">
                <Icon size={12} />
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function AIChatDemo() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(3);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping]);

  const send = (text?: string) => {
    const content = (text ?? inputValue).trim();
    if (!content) return;
    setMessages(prev => [...prev, { id: nextId.current++, role: 'user', content }]);
    setInputValue('');
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: nextId.current++,
        role: 'assistant',
        content: `**Отличный запрос!** Вот профессиональный текст по теме «${content}»:\n\nТекст создан с учётом целевой аудитории и ключевых триггеров конверсии по формуле AIDA. Включает сильный заголовок, выгоды для читателя и чёткий призыв к действию.\n\n✅ SEO-оптимизирован\n✅ Уникальность 98%\n✅ Готов к публикации`,
      }]);
    }, 2000);
  };

  return (
    <section id="chat-demo" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob animate-float-delayed" style={{
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)',
          bottom: '-10%', right: '-5%',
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/20 text-sm text-emerald-300 mb-6">
            <Sparkles size={13} className="text-emerald-400" />
            Попробуйте прямо сейчас — это бесплатно
          </div>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            ИИ-помощник в{' '}
            <span className="gradient-text">действии</span>
          </h2>
          <p className="text-lg xl:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            Живая демонстрация платформы. Напишите любой запрос
            и получите профессиональный текст за секунды.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-strong rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-black/60">
            {/* Chat header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <Sparkles size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">AI Writer Studio</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs text-white/35">Онлайн · GPT-4o</span>
                  </div>
                </div>
              </div>
              <button className="p-2 rounded-lg text-white/25 hover:text-white/50 hover:bg-white/5 transition-all cursor-pointer">
                <Settings2 size={16} />
              </button>
            </div>

            {/* Messages */}
            <div ref={messagesContainerRef} className="h-[480px] overflow-y-auto p-6 space-y-6">
              {messages.map((msg, i) => (
                <MessageBubble key={msg.id} message={msg} isNew={i >= initialMessages.length} />
              ))}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="flex gap-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex-shrink-0 flex items-center justify-center">
                      <Sparkles size={15} className="text-white" />
                    </div>
                    <div className="glass border border-white/8 rounded-2xl rounded-tl-sm">
                      <TypingIndicator />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick prompts */}
            <div className="px-6 py-3 border-t border-white/5 flex flex-wrap gap-2">
              {suggestedPrompts.map((p) => (
                <button key={p} onClick={() => send(p)} disabled={isTyping}
                  className="px-3.5 py-2 rounded-xl bg-white/4 border border-white/8 text-xs text-white/45 hover:text-white hover:border-white/20 hover:bg-white/8 transition-all cursor-pointer disabled:opacity-40">
                  {p}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-6 pb-6 pt-3">
              <div className="flex items-end gap-3 p-4 rounded-2xl glass border border-white/10 focus-within:border-indigo-500/40 transition-colors">
                <textarea
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
                  placeholder="Опишите, какой контент вам нужен..."
                  rows={1}
                  className="flex-1 bg-transparent text-sm text-white placeholder-white/25 resize-none focus:outline-none leading-relaxed"
                  style={{ minHeight: '24px', maxHeight: '120px' }}
                />
                <button
                  onClick={() => send()}
                  disabled={!inputValue.trim() || isTyping}
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95 disabled:opacity-40 cursor-pointer flex-shrink-0"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="text-xs text-white/20 text-center mt-2.5">
                Enter — отправить · Shift+Enter — новая строка
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
