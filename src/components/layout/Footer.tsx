import { Sparkles, MessageCircle, Code2, Globe, Video } from 'lucide-react';

const footerLinks = {
  Продукт: ['Возможности', 'Шаблоны', 'Аналитика', 'API', 'Интеграции'],
  Компания: ['О нас', 'Блог', 'Карьера', 'Пресса', 'Партнёры'],
  Ресурсы: ['Документация', 'Руководства', 'Обновления', 'Статус', 'Сообщество'],
  Поддержка: ['Справочный центр', 'Связаться с нами', 'Политика конфиденциальности', 'Условия использования'],
};

const socials = [
  { icon: MessageCircle, label: 'Telegram' },
  { icon: Code2, label: 'GitHub' },
  { icon: Globe, label: 'Сайт' },
  { icon: Video, label: 'YouTube' },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-[#020203]">
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/20 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              <span className="font-bold text-white text-sm tracking-tight">
                AI Writer<span className="gradient-text"> Studio</span>
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-6 max-w-xs">
              Платформа нового поколения для создания контента с помощью искусственного интеллекта. Быстро, точно, профессионально.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-200 cursor-pointer"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © 2025 AI Writer Studio. Все права защищены.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white/30">Все системы работают нормально</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
