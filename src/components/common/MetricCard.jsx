import {
  Wallet,
  Receipt,
  BedDouble,
  Bell,
  Home,
  User,
  Calendar,
} from 'lucide-react'

const iconMap = {
  wallet: Wallet,
  receipt: Receipt,
  bed: BedDouble,
  bell: Bell,
  home: Home,
  user: User,
  calendar: Calendar,
}

function TrendUpIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M5 1.5L8.5 5.5H6.2V8.5H3.8V5.5H1.5L5 1.5Z" fill="currentColor" />
    </svg>
  )
}

function TrendDownIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M5 8.5L1.5 4.5H3.8V1.5H6.2V4.5H8.5L5 8.5Z" fill="currentColor" />
    </svg>
  )
}

function resolveChangeVariant(change, changeVariant) {
  if (changeVariant) return changeVariant
  const text = String(change ?? '').trim()
  if (text.startsWith('-') || text.endsWith(' due') || text === 'Partial' || text === 'Outstanding') {
    return 'down'
  }
  if (text.startsWith('+') || text === 'Paid' || text === 'Cleared' || text === 'Active') {
    return 'up'
  }
  return 'neutral'
}

const variantClass = {
  up: 'bg-[#EAF8F0] text-[#12B76A]',
  down: 'bg-[#FDECEC] text-[#F04438]',
  neutral: 'bg-[#F5F6F8] text-[#667085]',
}

export default function MetricCard({
  title,
  value,
  change = '+0%',
  changeVariant,
  icon = 'wallet',
  iconBg = '#00265C',
}) {
  const Icon = iconMap[icon] || Wallet
  const valueText = String(value ?? '')
  const isLongValue = /\s/.test(valueText) && !valueText.startsWith('PKR')
  const variant = resolveChangeVariant(change, changeVariant)
  const TrendIcon = variant === 'down' ? TrendDownIcon : TrendUpIcon

  return (
    <article className="relative flex min-h-[138px] flex-col overflow-hidden rounded-[24px] bg-white px-[20px] pt-[18px] pb-[16px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <div className="flex items-start justify-between gap-3">
        <p className="pt-[2px] text-[13px] leading-[1.2] font-medium text-[#121212]">{title}</p>
        <span
          className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] text-white"
          style={{ backgroundColor: iconBg }}
        >
          <Icon size={15} strokeWidth={2} />
        </span>
      </div>

      <div className="mt-[14px] min-w-0">
        <p
          title={valueText}
          className={`truncate whitespace-nowrap font-sans font-bold text-[#121212] ${
            isLongValue
              ? 'text-[20px] leading-none tracking-[-0.03em]'
              : 'text-[28px] leading-none tracking-[-0.04em]'
          }`}
        >
          {valueText}
        </p>
        <div className="mt-[10px] flex items-center gap-[8px]">
          <span
            className={`inline-flex items-center gap-[4px] rounded-full px-[8px] py-[3px] text-[11px] font-semibold ${variantClass[variant]}`}
          >
            {variant !== 'neutral' ? <TrendIcon /> : null}
            {change}
          </span>
          <p className="text-[11px] leading-none text-[#98A2B3]">Overview</p>
        </div>
      </div>
    </article>
  )
}