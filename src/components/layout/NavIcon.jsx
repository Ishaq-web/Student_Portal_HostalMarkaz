import {
  LayoutGrid,
  User,
  BedDouble,
  Wallet,
  Receipt,
  Megaphone,
  MessageSquareWarning,
  ClipboardList,
  Bell,
  Settings,
} from 'lucide-react'

const iconMap = {
  grid: LayoutGrid,
  user: User,
  bed: BedDouble,
  wallet: Wallet,
  receipt: Receipt,
  megaphone: Megaphone,
  message: MessageSquareWarning,
  clipboard: ClipboardList,
  bell: Bell,
  settings: Settings,
}

export default function NavIcon({ icon, size = 16 }) {
  const Icon = iconMap[icon] || LayoutGrid
  return (
    <Icon
      size={size}
      strokeWidth={1.8}
      aria-hidden="true"
      className="transition-colors text-inherit"
    />
  )
}
