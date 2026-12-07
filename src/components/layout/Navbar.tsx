import { Link, NavLink } from 'react-router-dom';
import { Activity, LayoutDashboard, Users, Stethoscope } from 'lucide-react';
import { cn } from '../../lib/utils';

const items = [
  { to: '/', label: 'ผู้ป่วย', icon: Users },
  { to: '/check', label: 'เช็กด่วน', icon: Stethoscope },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200 pt-safe">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <span className="w-7 h-7 rounded-md bg-[color:var(--accent)] text-white flex items-center justify-center">
            <Activity size={16} />
          </span>
          <span>Smart Thermo</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[color:var(--accent-soft)] text-[color:var(--accent)]'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                )
              }
            >
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
