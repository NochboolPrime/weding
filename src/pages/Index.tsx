import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMAGE = "https://cdn.poehali.dev/projects/fac20f05-c18c-46cc-9ded-cca1fd1e0199/files/698c0ab0-ad85-42e3-abac-5966a445fc8d.jpg";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

const NAV_ITEMS = [
  { label: "О событии", href: "#about" },
  { label: "Программа", href: "#schedule" },
  { label: "Меню", href: "#menu" },
  { label: "Место", href: "#location" },
  { label: "Присутствие", href: "#rsvp" },
];

const SCHEDULE = [
  { time: "14:00", title: "Сбор гостей", desc: "Встреча гостей и фуршет", icon: "Users" },
  { time: "15:00", title: "Церемония", desc: "Торжественная роспись и клятвы", icon: "Heart" },
  { time: "16:30", title: "Фотосессия", desc: "Прогулка и памятные снимки", icon: "Camera" },
  { time: "18:00", title: "Банкет", desc: "Праздничный ужин и танцы", icon: "Music" },
  { time: "23:00", title: "Огненное шоу", desc: "Незабываемый финал вечера", icon: "Flame" },
];

const MENU_SECTIONS = [
  {
    title: "Закуски",
    icon: "Salad",
    items: ["Брускетта с томатами и базиликом", "Карпаччо из говядины", "Тарталетки с семгой", "Сырная тарелка с мёдом"],
  },
  {
    title: "Основное",
    icon: "UtensilsCrossed",
    items: ["Медальоны из телятины", "Лосось на гриле с трюфельным маслом", "Ризотто с белыми грибами", "Утиная грудка с вишнёвым соусом"],
  },
  {
    title: "Десерты",
    icon: "Cake",
    items: ["Свадебный торт «Пион»", "Макарон ассорти", "Панна котта с ягодами", "Шоколадный фонтан"],
  },
];

export default function Index() {
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpAttend, setRsvpAttend] = useState<"yes" | "no" | null>(null);
  const [rsvpGuests, setRsvpGuests] = useState(1);
  const [rsvpDiet, setRsvpDiet] = useState("");
  const [rsvpSent, setRsvpSent] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    setRsvpSent(true);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--wedding-cream)", color: "var(--wedding-dark)" }}>

      {/* NAV */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3 bg-white/80 backdrop-blur-md shadow-sm" : "py-5 bg-transparent"}`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <span className="font-display text-xl italic" style={{ color: "var(--wedding-rose)" }}>
            А & М
          </span>
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">{item.label}</a>
            ))}
          </nav>
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            <Icon name={mobileOpen ? "X" : "Menu"} size={20} />
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-stone-100 px-6 py-4 flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link" onClick={() => setMobileOpen(false)}>{item.label}</a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(253,249,242,0.35) 0%, rgba(253,249,242,0.55) 60%, rgba(253,249,242,0.95) 100%)" }} />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="fade-up-1 font-golos text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "var(--wedding-gold)" }}>
            Мы приглашаем вас разделить нашу радость
          </p>
          <h1 className="fade-up-2 font-display text-7xl md:text-9xl italic leading-none mb-4" style={{ color: "var(--wedding-dark)" }}>
            Анна
          </h1>
          <div className="fade-up-3 divider-ornament my-3">
            <span className="font-display text-2xl italic" style={{ color: "var(--wedding-gold)" }}>&</span>
          </div>
          <h1 className="fade-up-3 font-display text-7xl md:text-9xl italic leading-none mb-8" style={{ color: "var(--wedding-dark)" }}>
            Михаил
          </h1>
          <p className="fade-up-4 font-golos text-lg tracking-widest" style={{ color: "var(--wedding-muted)" }}>
            14 июня 2025 · Москва
          </p>
          <div className="fade-up-5 mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#rsvp" className="btn-wedding btn-wedding-filled">Подтвердить присутствие</a>
            <a href="#about" className="btn-wedding">О торжестве</a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" style={{ color: "var(--wedding-gold)" }}>
          <Icon name="ChevronDown" size={24} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-padding max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="font-golos text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--wedding-gold)" }}>О событии</p>
            <h2 className="font-display text-5xl md:text-6xl italic mb-6" style={{ color: "var(--wedding-dark)" }}>
              Наша история любви
            </h2>
            <div className="divider-ornament mb-8">
              <span style={{ color: "var(--wedding-gold)" }}>✦</span>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <div className="space-y-6 font-golos text-base leading-relaxed" style={{ color: "var(--wedding-muted)" }}>
              <p>
                Мы познакомились пять лет назад в один обычный осенний день, который навсегда изменил наши жизни. С тех пор каждый момент, проведённый вместе, стал для нас настоящим сокровищем.
              </p>
              <p>
                14 июня 2025 года мы произнесём свои клятвы и начнём новую главу нашей истории — и хотим, чтобы вы были рядом в этот особенный день.
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", fontStyle: "italic", color: "var(--wedding-dark)" }}>
                «Любовь — это не смотреть друг на друга, это смотреть вместе в одном направлении.»
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "5", label: "лет вместе" },
                { num: "14", label: "июня 2025" },
                { num: "120", label: "дорогих гостей" },
                { num: "∞", label: "любви и счастья" },
              ].map((item) => (
                <div key={item.label} className="card-wedding rounded-2xl p-8 text-center">
                  <div className="font-display text-5xl italic mb-2" style={{ color: "var(--wedding-rose)" }}>{item.num}</div>
                  <div className="font-golos text-xs tracking-wider uppercase" style={{ color: "var(--wedding-muted)" }}>{item.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SCHEDULE */}
      <section id="schedule" style={{ background: "var(--wedding-blush)" }} className="section-padding">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="font-golos text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--wedding-gold)" }}>Программа</p>
              <h2 className="font-display text-5xl md:text-6xl italic mb-4" style={{ color: "var(--wedding-dark)" }}>
                День торжества
              </h2>
              <div className="divider-ornament">
                <span style={{ color: "var(--wedding-gold)" }}>✦</span>
              </div>
            </div>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block" style={{ background: "rgba(200, 169, 126, 0.3)", transform: "translateX(-50%)" }} />
            <div className="space-y-8">
              {SCHEDULE.map((item, i) => (
                <AnimatedSection key={item.time}>
                  <div className={`flex items-center gap-6 md:gap-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="card-wedding rounded-2xl p-6">
                        <div className="font-display text-3xl italic mb-1" style={{ color: "var(--wedding-rose)" }}>{item.time}</div>
                        <div className="font-golos font-medium text-lg mb-1" style={{ color: "var(--wedding-dark)" }}>{item.title}</div>
                        <div className="font-golos text-sm" style={{ color: "var(--wedding-muted)" }}>{item.desc}</div>
                      </div>
                    </div>
                    <div className="hidden md:flex w-10 h-10 rounded-full items-center justify-center flex-shrink-0 z-10"
                      style={{ background: "var(--wedding-rose)", color: "white" }}>
                      <Icon name={item.icon} size={18} />
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="section-padding max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="font-golos text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--wedding-gold)" }}>Меню</p>
            <h2 className="font-display text-5xl md:text-6xl italic mb-4" style={{ color: "var(--wedding-dark)" }}>
              Гастрономическое путешествие
            </h2>
            <div className="divider-ornament">
              <span style={{ color: "var(--wedding-gold)" }}>✦</span>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {MENU_SECTIONS.map((section) => (
            <AnimatedSection key={section.title}>
              <div className="card-wedding rounded-2xl p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(200,169,126,0.15)" }}>
                    <Icon name={section.icon} size={18} style={{ color: "var(--wedding-gold)" }} />
                  </div>
                  <h3 className="font-display text-2xl italic" style={{ color: "var(--wedding-dark)" }}>{section.title}</h3>
                </div>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 font-golos text-sm" style={{ color: "var(--wedding-muted)" }}>
                      <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--wedding-gold)" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" style={{ background: "var(--wedding-blush)" }} className="section-padding">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="font-golos text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--wedding-gold)" }}>Место проведения</p>
              <h2 className="font-display text-5xl md:text-6xl italic mb-4" style={{ color: "var(--wedding-dark)" }}>
                Как нас найти
              </h2>
              <div className="divider-ornament">
                <span style={{ color: "var(--wedding-gold)" }}>✦</span>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <div className="space-y-8">
                <div className="card-wedding rounded-2xl p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon name="MapPin" size={20} style={{ color: "var(--wedding-rose)" }} />
                    <h3 className="font-display text-2xl italic" style={{ color: "var(--wedding-dark)" }}>Адрес площадки</h3>
                  </div>
                  <p className="font-golos font-medium text-base mb-1" style={{ color: "var(--wedding-dark)" }}>Усадьба «Архангельское»</p>
                  <p className="font-golos text-sm" style={{ color: "var(--wedding-muted)" }}>Московская область, Красногорский р-н, пос. Архангельское</p>
                </div>

                <div className="card-wedding rounded-2xl p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon name="Car" size={20} style={{ color: "var(--wedding-rose)" }} />
                    <h3 className="font-display text-2xl italic" style={{ color: "var(--wedding-dark)" }}>Как добраться</h3>
                  </div>
                  <div className="space-y-3 font-golos text-sm" style={{ color: "var(--wedding-muted)" }}>
                    <div className="flex items-start gap-2">
                      <Icon name="Car" size={15} className="mt-0.5 flex-shrink-0" />
                      <span><strong className="font-medium" style={{ color: "var(--wedding-dark)" }}>На машине:</strong> по Новорижскому шоссе, выезд на Архангельское, 30 мин от МКАД</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="Train" size={15} className="mt-0.5 flex-shrink-0" />
                      <span><strong className="font-medium" style={{ color: "var(--wedding-dark)" }}>На электричке:</strong> с Рижского вокзала до ст. Архангельское</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="Bus" size={15} className="mt-0.5 flex-shrink-0" />
                      <span><strong className="font-medium" style={{ color: "var(--wedding-dark)" }}>Шаттл:</strong> мы организуем бесплатный транспорт от м. Тушинская в 13:00</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href="https://yandex.ru/maps/?pt=37.167,55.783&z=14"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wedding w-full justify-center"
                  >
                    <Icon name="ExternalLink" size={15} />
                    Открыть в Яндекс.Картах
                  </a>
                  <a
                    href="https://taxi.yandex.ru/route?end-lat=55.783&end-lon=37.167&end-name=%D0%A3%D1%81%D0%B0%D0%B4%D1%8C%D0%B1%D0%B0+%C2%AB%D0%90%D1%80%D1%85%D0%B0%D0%BD%D0%B3%D0%B5%D0%BB%D1%8C%D1%81%D0%BA%D0%BE%D0%B5%C2%BB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wedding btn-wedding-filled w-full justify-center"
                  >
                    <Icon name="Car" size={15} />
                    Заказать такси
                  </a>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="rounded-2xl overflow-hidden shadow-lg" style={{ border: "1px solid rgba(200,169,126,0.3)", height: "450px" }}>
                <iframe
                  src="https://yandex.ru/map-widget/v1/?pt=37.167,55.783&z=14&l=map"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen
                  title="Карта площадки"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* RSVP */}
      <section id="rsvp" className="section-padding max-w-2xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-12">
            <p className="font-golos text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--wedding-gold)" }}>Присутствие</p>
            <h2 className="font-display text-5xl md:text-6xl italic mb-4" style={{ color: "var(--wedding-dark)" }}>
              Вы придёте?
            </h2>
            <div className="divider-ornament mb-4">
              <span style={{ color: "var(--wedding-gold)" }}>✦</span>
            </div>
            <p className="font-golos text-sm" style={{ color: "var(--wedding-muted)" }}>
              Просим подтвердить своё присутствие до 1 мая 2025 года
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          {rsvpSent ? (
            <div className="card-wedding rounded-2xl p-12 text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: "rgba(201,133,138,0.15)" }}>
                <Icon name="Heart" size={28} style={{ color: "var(--wedding-rose)" }} />
              </div>
              <h3 className="font-display text-3xl italic mb-3" style={{ color: "var(--wedding-dark)" }}>Спасибо!</h3>
              <p className="font-golos text-sm" style={{ color: "var(--wedding-muted)" }}>
                Мы получили ваш ответ и с нетерпением ждём встречи с вами.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRsvp} className="card-wedding rounded-2xl p-10 space-y-6">
              <div>
                <label className="block font-golos text-xs tracking-wider uppercase mb-2" style={{ color: "var(--wedding-muted)" }}>
                  Ваше имя и фамилия
                </label>
                <input
                  type="text"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="Иван Иванов"
                  required
                  className="w-full px-4 py-3 rounded-lg font-golos text-sm bg-white/80 outline-none transition-all"
                  style={{ border: "1px solid rgba(200,169,126,0.4)", color: "var(--wedding-dark)" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--wedding-gold)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(200,169,126,0.4)")}
                />
              </div>

              <div>
                <label className="block font-golos text-xs tracking-wider uppercase mb-3" style={{ color: "var(--wedding-muted)" }}>
                  Вы придёте?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val: "yes", label: "Да, с удовольствием!", icon: "Heart" },
                    { val: "no", label: "К сожалению, нет", icon: "HeartOff" },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setRsvpAttend(opt.val as "yes" | "no")}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl transition-all font-golos text-sm"
                      style={{
                        border: `1px solid ${rsvpAttend === opt.val ? "var(--wedding-rose)" : "rgba(200,169,126,0.3)"}`,
                        background: rsvpAttend === opt.val ? "rgba(201,133,138,0.12)" : "white",
                        color: rsvpAttend === opt.val ? "var(--wedding-rose)" : "var(--wedding-muted)",
                      }}
                    >
                      <Icon name={opt.icon} size={20} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {rsvpAttend === "yes" && (
                <div>
                  <label className="block font-golos text-xs tracking-wider uppercase mb-2" style={{ color: "var(--wedding-muted)" }}>
                    Количество гостей (включая вас)
                  </label>
                  <div className="flex items-center gap-4">
                    <button type="button" onClick={() => setRsvpGuests(Math.max(1, rsvpGuests - 1))}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                      style={{ border: "1px solid rgba(200,169,126,0.4)", color: "var(--wedding-dark)" }}>
                      <Icon name="Minus" size={16} />
                    </button>
                    <span className="font-display text-3xl italic w-8 text-center" style={{ color: "var(--wedding-dark)" }}>{rsvpGuests}</span>
                    <button type="button" onClick={() => setRsvpGuests(Math.min(6, rsvpGuests + 1))}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                      style={{ border: "1px solid rgba(200,169,126,0.4)", color: "var(--wedding-dark)" }}>
                      <Icon name="Plus" size={16} />
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block font-golos text-xs tracking-wider uppercase mb-2" style={{ color: "var(--wedding-muted)" }}>
                  Пожелания по меню или аллергии
                </label>
                <textarea
                  value={rsvpDiet}
                  onChange={(e) => setRsvpDiet(e.target.value)}
                  placeholder="Необязательно..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg font-golos text-sm bg-white/80 outline-none resize-none transition-all"
                  style={{ border: "1px solid rgba(200,169,126,0.4)", color: "var(--wedding-dark)" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--wedding-gold)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(200,169,126,0.4)")}
                />
              </div>

              <button type="submit" className="btn-wedding btn-wedding-filled w-full justify-center">
                <Icon name="Send" size={16} />
                Отправить ответ
              </button>
            </form>
          )}
        </AnimatedSection>
      </section>

      {/* FOOTER */}
      <footer className="py-12 text-center" style={{ borderTop: "1px solid rgba(200,169,126,0.25)" }}>
        <div className="font-display text-4xl italic mb-3" style={{ color: "var(--wedding-rose)" }}>Анна & Михаил</div>
        <p className="font-golos text-xs tracking-widest uppercase" style={{ color: "var(--wedding-muted)" }}>14 · 06 · 2025</p>
        <div className="mt-6 flex justify-center">
          <span style={{ color: "var(--wedding-gold)", fontSize: "1.2rem" }}>✦</span>
        </div>
      </footer>
    </div>
  );
}