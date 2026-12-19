import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { LAYERS } from '../lib/data'
import { mountField } from './contour'

export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => mountField(canvas.current!), [])
  return (
    <section id="top" className="atlas">
      <canvas ref={canvas} aria-hidden />
      <div className="intro">
        <span className="release">Strata / Edge Platform 03</span>
        <h1>
          Инфраструктура
          <br />
          <em>по слоям</em>
        </h1>
        <p>
          От первого запроса до метрик. Разворачивайте код, храните данные и следите за сервисами на одной
          платформе.
        </p>
        <div className="actions">
          <a href="#start" className="btn">
            <span className="tx">
              <span>Запросить доступ</span>
              <span aria-hidden>Запросить доступ</span>
            </span>
            <ArrowUpRight size={18} />
          </a>
          <a href="#layers">
            Изучить слои <ArrowDown size={16} />
          </a>
        </div>
      </div>
      <div className="layer-index">
        {LAYERS.map((l) => (
          <a key={l.id} href={`#layer-${l.id}`} title={l.title}>
            <l.icon size={19} strokeWidth={1.5} />
            <span>{l.name}</span>
            <small>{l.spec[0]}</small>
          </a>
        ))}
      </div>
    </section>
  )
}
