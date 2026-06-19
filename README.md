# Strata — Premium Studio Landing

Лендинг для вымышленной edge-инфраструктуры **Strata** («инфраструктура, собранная слоями»). Сделан в **Studio**-эстетике — намеренно светлый, типографический, с одним акцентом — как контраст тёмным AI-SaaS лендингам в портфолио.

Построен по скилу `premium-website-designer`: тишина, типографическая тяжесть, нелинейная сетка, микро-движение, материальность. Один акцентный цвет, монохромная графитовая шкала, без радужных градиентов, левое выравнивание, CTA — только после объяснения продукта.

## Стек

- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS v4** (токены через `@theme`)
- **Lenis** — инерционный smooth scroll
- **GSAP ScrollTrigger** — pin-секция слоёв (scroll-driven storytelling)
- **Framer Motion** — kinetic typography, magnetic CTA, scroll-reveal манифест
- **Lucide** — иконки

## Дизайн-язык

| Токен | Значение |
|-------|----------|
| Paper (bg) | `#FAF9F5` off-white |
| Ink (текст) | `#14141A` графит + шкала `#3A3A44` / `#75757F` |
| Signal (единственный акцент) | `#FF4D14` |
| Display | Unbounded |
| Body | Inter · Mono — JetBrains Mono |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` (out-quart) |
| Радиусы | 16 / 24px (без `rounded-[40px]`) |

Премиум-приёмы: noise-текстура поверх off-white (материальность), kinetic line-reveal заголовки (клип + подъём), per-word brighten манифеста на скролле, навбар появляется только на scroll-up, тёмный ink-блок в финале как ритм-брейк.

## Структура

```
src/
├─ App.tsx                 # Lenis + scroll-progress + noise + секции
├─ components/
│  ├─ Navbar.tsx           # появляется на scroll-up (не sticky-always)
│  ├─ Hero.tsx             # kinetic-заголовок, без CTA, стек-слои справа
│  ├─ Manifesto.tsx        # per-word reveal на скролле (useTransform)
│  ├─ LayersScroll.tsx     # GSAP pin: 4 слоя, crossfade + активная полоса
│  ├─ Metrics.tsx          # сдержанные крупные числа
│  ├─ Work.tsx             # Studio case-rows с hover-rail
│  ├─ Capabilities.tsx     # нелинейная сетка + sticky-интро + stack-marquee
│  ├─ StartCTA.tsx         # тёмный ink-блок, магнитная кнопка
│  ├─ Footer.tsx
│  └─ ui.tsx               # Kinetic, CTA (magnetic), Label
├─ hooks/                  # useLenis, useMagnetic, useMediaQuery, usePrefersReducedMotion
└─ lib/                    # data (слои/кейсы/метрики), motion-пресеты
```

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run preview
```

## Доступность / производительность

- Анимации только на `transform` / `opacity`; GSAP код-сплитится.
- Полная поддержка `prefers-reduced-motion` (Lenis и pin-секция отключаются, слои становятся статичным стеком).
- Деградация на мобильных (pin → стек, parallax off).
- Семантика, skip-link, focus-visible, контраст графита ≥ 4.5:1.
