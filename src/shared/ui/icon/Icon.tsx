import './font/icons.css'
import type { IconsId } from './font/icons'

type IconProps = {
  name: IconsId
  size?: 16 | 20 | 24
  className?: string
}

export function Icon({ name, size = 24, className }: IconProps) {
  return (
    <span
      aria-hidden
      className={['icon', `icon-${name}`, 'inline-block shrink-0 leading-none', className]
        .filter(Boolean)
        .join(' ')}
      style={{ fontSize: size }}
    />
  )
}
