const COLS = [
  { title: 'Платформа', links: ['Edge', 'Runtime', 'Данные', 'Наблюдаемость'] },
  { title: 'Ресурсы', links: ['Документация', 'Статус', 'Changelog', 'API'] },
  { title: 'Компания', links: ['О нас', 'Блог', 'Карьера', 'Контакты'] },
]

export default function Footer() {
  return (
    <footer className="border-t border-line-soft px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 flex-col justify-center gap-[3px] rounded-lg bg-ink px-2">
              <span className="h-[3px] w-full rounded-full bg-paper" />
              <span className="h-[3px] w-full rounded-full bg-signal" />
              <span className="h-[3px] w-full rounded-full bg-ink-3" />
            </span>
            <span className="font-display text-base font-semibold text-ink">Strata</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink-3">
            Инфраструктура, собранная слоями. Edge, runtime, данные и наблюдаемость в одной платформе.
          </p>
        </div>

        {COLS.map((col) => (
          <div key={col.title} className="flex flex-col gap-3.5">
            <p className="mono-label">{col.title}</p>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="link-underline text-sm text-ink-2 hover:text-ink">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-line-soft pt-7 text-xs text-ink-3 sm:flex-row">
        <p>© {new Date().getFullYear()} Strata Systems. Сделано слоями.</p>
        <div className="flex gap-6">
          <a href="#" className="link-underline hover:text-ink">Конфиденциальность</a>
          <a href="#" className="link-underline hover:text-ink">Условия</a>
        </div>
      </div>
    </footer>
  )
}
