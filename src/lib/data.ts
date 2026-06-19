import { Globe, Cpu, Database, Activity, type LucideIcon } from 'lucide-react'

export type Layer = {
  id: string
  index: string
  name: string
  title: string
  body: string
  icon: LucideIcon
  spec: string[]
}

/** The four strata — the product, told as a vertical section of layers. */
export const LAYERS: Layer[] = [
  {
    id: 'edge',
    index: '01',
    name: 'Edge',
    title: 'Запросы приземляются в 12 мс',
    body: 'Глобальная сеть из 310 точек присутствия. Маршрутизация, кэш и TLS терминируются у пользователя — не в одном регионе.',
    icon: Globe,
    spec: ['310 PoP', 'Anycast', '0-RTT TLS'],
  },
  {
    id: 'runtime',
    index: '02',
    name: 'Runtime',
    title: 'Код исполняется без холодного старта',
    body: 'Изолированные V8-окружения поднимаются за 5 мс. Один билд — деплой на весь периметр, без контейнеров и прогрева.',
    icon: Cpu,
    spec: ['5ms boot', 'V8 isolates', 'WASI'],
  },
  {
    id: 'data',
    index: '03',
    name: 'Данные',
    title: 'Состояние живёт рядом с вычислением',
    body: 'Реплицированное хранилище с строгой согласованностью на чтении. Данные следуют за нагрузкой, а не наоборот.',
    icon: Database,
    spec: ['Multi-region', 'Strong reads', 'CRDT sync'],
  },
  {
    id: 'observability',
    index: '04',
    name: 'Наблюдаемость',
    title: 'Каждый запрос виден насквозь',
    body: 'Трейсы, логи и метрики собираются на том же слое, где выполняется код. Никаких агентов и отдельного pipeline.',
    icon: Activity,
    spec: ['Live traces', 'Structured logs', 'p99 alerts'],
  },
]

export type Metric = { value: string; label: string }

export const METRICS: Metric[] = [
  { value: '12 мс', label: 'медиана latency на периметре' },
  { value: '99.99%', label: 'аптайм за последние 12 месяцев' },
  { value: '310', label: 'точек присутствия по миру' },
  { value: '4.2B', label: 'запросов в сутки' },
]

export type WorkCase = {
  client: string
  result: string
  field: string
  year: string
}

/** Selected work — Studio-style case rows. */
export const WORK: WorkCase[] = [
  { client: 'Northbound', result: 'Перенесли API на edge — p99 упал с 240 до 31 мс', field: 'Fintech', year: '2025' },
  { client: 'Carbon Index', result: 'Один деплой на 40 регионов вместо ручной раскатки', field: 'Climate', year: '2025' },
  { client: 'Pillar', result: 'Убрали отдельный observability-stack, сэкономили 60%', field: 'Dev tools', year: '2024' },
  { client: 'Mistral Goods', result: 'Чёрная пятница без единого холодного старта', field: 'E-commerce', year: '2024' },
]

export const CAPABILITIES = [
  { title: 'Один билд — весь периметр', body: 'Деплой проходит на 310 точек одновременно. Откат — за один запрос, без простоя.' },
  { title: 'Преференции по latency', body: 'Маршрутизация выбирает не ближайший, а самый быстрый узел в реальном времени.' },
  { title: 'Состояние без БД-зоопарка', body: 'KV, очереди и реляционка живут на одном слое и реплицируются автоматически.' },
  { title: 'Трейс на каждый запрос', body: 'Сэмплинг 100% по умолчанию. Платите за хранение, а не за видимость.' },
  { title: 'Secrets как код', body: 'Версионируемые секреты с областью видимости на окружение и регион.' },
  { title: 'Git-нативный workflow', body: 'Preview-окружение на каждый PR, продакшен — на merge. Без YAML-марафона.' },
]

export const STACK = [
  'TypeScript',
  'Rust',
  'WebAssembly',
  'Postgres',
  'Redis',
  'OpenTelemetry',
  'GitHub',
  'Terraform',
]
