import {
  LayoutGrid,
  User,
  BedDouble,
  Wallet,
  MessageSquareWarning,
  Bell,
  Settings,
} from 'lucide-react'

const iconMap = {
  grid: LayoutGrid,
  user: User,
  bed: BedDouble,
  wallet: Wallet,
  message: MessageSquareWarning,
  bell: Bell,
  settings: Settings,
}

export default function NavIcon({ icon, size = 18 }) {
  const Icon = iconMap[icon] || LayoutGrid
  return <Icon size={size} strokeWidth={2} aria-hidden="true" />
}
