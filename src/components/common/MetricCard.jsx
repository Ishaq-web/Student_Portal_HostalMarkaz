import {
  Wallet,
  Receipt,
  BedDouble,
  Bell,
  Home,
  User,
} from 'lucide-react'

const iconMap = {
  wallet: Wallet,
  receipt: Receipt,
  bed: BedDouble,
  bell: Bell,
  home: Home,
  user: User,
}

function TrendUpIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M5 1.5L8.5 5.5H6.2V8.5H3.8V5.5H1.5L5 1.5Z" fill="currentColor" />
    </svg>
  )
}

export default function MetricCard({
  title,
  value,
  change = '+0%',
  icon = 'wallet',
  iconBg = '#00265C',
}) {
  const Icon = iconMap[icon] || Wallet
  const valueText = String(value ?? '')
  const isLongValue = /\s/.test(valueText) && !valueText.startsWith('PKR')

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
          <span className="inline-flex items-center gap-[4px] rounded-full bg-[#EAF8F0] px-[8px] py-[3px] text-[11px] font-semibold text-[#12B76A]">
            <TrendUpIcon />
            {change}
          </span>
          <p className="text-[11px] leading-none text-[#98A2B3]">Overview</p>
        </div>
      </div>
    </article>
  )
}
