import { Link } from 'react-router-dom'
import logoImage from '../assets/IMG_4485.jpeg'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0 group text-current">
      <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-gold-soft bg-white shadow-md shadow-black/10 transition-transform duration-200 group-hover:scale-105">
        <img src={logoImage} alt="شعار نادي الكتابة" className="h-full w-full object-cover object-center" />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block font-bold text-base">نادي الكتابة</span>
          <span className="block text-[10px] tracking-[0.14em] opacity-60">WRITING CLUB KSA</span>
        </span>
      )}
    </Link>
  )
}
